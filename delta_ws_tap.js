// Observes WebSocket traffic. Does not redirect or filter packets.
(function () {
    'use strict';
    var win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    if (win.__DeltaWsTapInstalled) return;
    win.__DeltaWsTapInstalled = true;

    var NativeWebSocket = win.WebSocket;
    win.__NativeWebSocket = NativeWebSocket;

    var stats = {
        sockets: 0,
        open: 0,
        incoming: 0,
        outgoing: 0,
        urls: {}
    };
    var recent = [];

    function classify(url, data) {
        var text = '';
        try {
            if (typeof data === 'string') text = data;
            else if (data && data.byteLength != null) {
                var n = Math.min(64, data.byteLength || data.length || 0);
                var view = data instanceof ArrayBuffer ? new Uint8Array(data, 0, n) : new Uint8Array(data.buffer || data, 0, n);
                text = String.fromCharCode.apply(null, Array.prototype.slice.call(view, 0, n));
            }
        } catch (e) {}

        var u = String(url || '').toLowerCase();
        if (/chat/.test(u) || /"type"\s*:\s*"chat"/i.test(text)) return 'chat';
        if (/minimap|mini-map/.test(u) || /minimap/i.test(text)) return 'minimap';
        if (/spectat/.test(u) || /spectat/i.test(text)) return 'spectator';
        if (/player/.test(u) || /playerList|playerUpdate/i.test(text)) return 'players';
        if (/live-arena|agario\.miniclip|party_id/.test(u)) return 'agar-game';
        if (/delt\.io|delta/.test(u)) return 'delta';
        return 'other';
    }

    function tap(dir, url, data) {
        var type = classify(url, data);
        var size = (data && (data.length || data.byteLength)) || 0;
        if (dir === 'in') stats.incoming++;
        else stats.outgoing++;
        stats.urls[url] = (stats.urls[url] || 0) + 1;
        var entry = { dir: dir, url: url, type: type, size: size, at: Date.now() };
        recent.push(entry);
        if (recent.length > 200) recent.shift();
        if (win.__DELTA_WS_LOG) {
            console.log('[DeltaTap]', dir, type, size + 'b', url);
        }
        if (win.DeltaTap && typeof win.DeltaTap.onPacket === 'function') {
            try { win.DeltaTap.onPacket(entry, data); } catch (e) {}
        }
    }

    function TappedWebSocket(url, protocols) {
        var ws = protocols === undefined
            ? new NativeWebSocket(url)
            : new NativeWebSocket(url, protocols);

        stats.sockets++;
        console.log('[DeltaTap] connecting', url);

        var origSend = ws.send.bind(ws);
        ws.send = function (data) {
            tap('out', url, data);
            return origSend(data);
        };

        ws.addEventListener('open', function () {
            stats.open++;
            console.log('[DeltaTap] open', url);
        });
        ws.addEventListener('message', function (ev) {
            tap('in', url, ev.data);
        });
        ws.addEventListener('close', function (ev) {
            stats.open = Math.max(0, stats.open - 1);
            console.log('[DeltaTap] close', url, ev.code, ev.reason || '');
        });
        ws.addEventListener('error', function () {
            console.warn('[DeltaTap] error', url);
        });

        return ws;
    }

    TappedWebSocket.prototype = NativeWebSocket.prototype;
    TappedWebSocket.CONNECTING = NativeWebSocket.CONNECTING;
    TappedWebSocket.OPEN = NativeWebSocket.OPEN;
    TappedWebSocket.CLOSING = NativeWebSocket.CLOSING;
    TappedWebSocket.CLOSED = NativeWebSocket.CLOSED;
    try { Object.defineProperty(TappedWebSocket, 'name', { value: 'WebSocket' }); } catch (e) {}

    win.WebSocket = TappedWebSocket;
    win.DeltaTap = {
        NativeWebSocket: NativeWebSocket,
        stats: stats,
        recent: recent,
        enableLog: function (on) { win.__DELTA_WS_LOG = !!on; }
    };

    console.log('[DeltaTap] WebSocket observer ready (pass-through, no filtering)');
})();
