// ==UserScript==
// @name        HG8245H5 Console
// @namespace   rizki.hg8245h5
// @version     2.0.0
// @description Modern dashboard for the Huawei HG8245H5 router: status, WiFi, diagnostics + speed test, advanced, network, system, help. Data straight from the router, no cloud account.
// @match       http://192.168.100.1/*
// @match       https://192.168.100.1/*
// @match       http://192.168.18.1/*
// @match       https://192.168.18.1/*
// @updateURL   https://rizukidesz.github.io/huawei-hg8245h5-console/console.user.js
// @downloadURL https://rizukidesz.github.io/huawei-hg8245h5-console/console.user.js
// @grant       none
// @noframes
// @run-at      document-start
// ==/UserScript==

(function () {
'use strict';

var WLAN_PAGE = 'html/amp/wlanbasic/WlanBasic.asp';
var DEV_PAGE = 'html/bbsp/common/GetLanUserDevInfo.asp';
var DEV_DETAIL_PAGE = 'html/bbsp/userdevinfo/userdetdevinfo.asp';
var WAN_LIST_PAGE = 'html/bbsp/common/getwanlist.asp';
var WAN_INFO_PAGE = 'html/bbsp/waninfo/waninfo.asp';
var MAIN_PAGE = 'CustomApp/mainpage.asp';
var RAND_PAGE = 'asp/GetRandCount.asp';
var RAND_TOKEN_PAGE = 'html/ssmp/common/GetRandToken.asp';
var OPTIC_PAGE = 'html/amp/opticinfo/opticinfo.asp';
var SYS_PAGE = 'html/ssmp/deviceinfo/deviceinfo.asp';
var ETH_PAGE = 'html/amp/ethinfo/ethinfo.asp';
var WLANINFO_PAGE = 'html/amp/wlaninfo/wlaninfo.asp';
var SELFTEST_PAGE = 'html/bbsp/maintenance/getEquipTestResultsmart.asp';
var MAC_PAGE = 'html/bbsp/macfilter/macfilter.asp';
var DHCPSTATIC_PAGE = 'html/bbsp/dhcpstatic/dhcpstatic.asp';
var DHCPLEASE_PAGE = 'html/bbsp/common/GetLanUserDhcpInfo.asp';
var DMZ_PAGE = 'html/bbsp/dmz/dmz.asp';
var ONTSTATE_PAGE = 'html/bbsp/common/ontstate.asp';
var DHCPSRV_PAGE = 'html/bbsp/dhcpservercfg/dhcp2.asp';
var FIREWALL_PAGE = 'html/bbsp/firewalllevel/firewalllevel.asp';
var ALG_PAGE = 'html/bbsp/alg/alg.asp';
var TR069_PAGE = 'html/ssmp/tr069/tr069.asp';
var CFGFILE_PAGE = 'html/ssmp/cfgfile/cfgfile.asp';
var DHCPSRV_FULL_PAGE = 'html/bbsp/dhcpservercfg/dhcp2.asp';
var DNSHOSTS_LIST_PAGE = 'html/bbsp/common/dnshostslist.asp';
var DNSHOSTS_PAGE = 'html/bbsp/dnsconfiguration/dnshosts.asp';
var DNSHOSTS_ALT_PAGE = 'html/bbsp/dnsconfiguration/dnsconfigcommon.asp';
var PORTMAP_PAGE = 'html/bbsp/portmapping/portmapping.asp';
var WLANADV_PAGE = 'html/amp/wlanadv/WlanAdvance.asp';
var PARENTAL_PAGE = 'html/bbsp/parentalctrl/parentalctrlmac.asp';
var PARENTAL_INFO_PAGE = 'html/bbsp/common/parentalctrlinfo.asp';
var DDNS_PAGE = 'html/bbsp/ddns/ddns.asp';
var UPNP_PAGE = 'html/bbsp/upnp/upnp.asp';
var ONTAUTH_PAGE = 'html/amp/ontauth/password.asp';
var GUIDE_PAGE = 'html/ssmp/cfgguide/guideindex.asp';
var PROV_PAGE = 'html/ssmp/bss/bssinfo.asp';
var PROV_STATE_PAGE = 'html/ssmp/common/GetDeviceState.asp';
var VOIP_PAGE = 'html/voip/status/sipvoipmaintain.asp';
var VOIP_ALT_PAGE = 'html/voip/status/h248voipmaintain.asp';
var STA_QUERY_PAGE = 'html/amp/wlaninfo/getassociateddeviceinfo.asp';
var NAP_QUERY_PAGE = 'html/amp/wlaninfo/getneighbourAPinfo.asp';
var RADAR_PAGE = 'html/amp/wlaninfo/getradar.asp';
var HOMENET_PAGE = 'html/amp/wificoverinfo/wlancoverinfo.asp';
var TOPO_PAGE = 'html/amp/wificoverinfo/getTopoInfo.asp';
var SNTP_PAGE = 'html/ssmp/sntp/sntp.asp';
var ARPPING_PAGE = 'html/bbsp/arpping/arpping.asp';
var USERS_PAGE = 'html/ssmp/accoutcfg/ontmngt.asp';
var ACL_PAGE = 'html/bbsp/acl/aclsmart.asp';
var NTP_PRESETS = ['cpentp.superonline.net', 'clock.fmt.he.net', 'clock.nyc.he.net', 'clock.sjc.he.net', 'clock.via.net', 'ntp1.tummy.com', 'time.cachenetworks.com', 'time.nist.gov', 'time.windows.com'];
var SUPPORT_CANDIDATES = ['html/ssmp/support/support.asp', 'html/support/support.asp', 'CustomApp/support.asp', 'html/ssmp/help/help.asp'];
var FW_CANDIDATES = ['html/ssmp/upgrade/upgrade.asp', 'html/ssmp/update/update.asp', 'html/ssmp/maintenance/maintenance.asp'];
var RESET_PAGES = ['html/ssmp/accoutcfg/ontmngt.asp', 'html/ssmp/reset/reset.asp', 'html/ssmp/cfgfile/cfgfileroot.asp'];
var RESET_NODE = 'InternetGatewayDevice.X_HW_DEBUG.SMP.DM.ResetBoard';
var DBSAVE_NODE = 'InternetGatewayDevice.X_HW_DEBUG.SMP.DM.DBSave';
var CFG_ACTION = 'InternetGatewayDevice.X_HW_DEBUG.WLANConfigAction';
var WIFI_COVER_NODE = 'InternetGatewayDevice.X_HW_DEBUG.AMP.WifiCoverSetWlanBasic';
var DHCPSTATIC_NODE = 'InternetGatewayDevice.LANDevice.1.LANHostConfigManagement.DHCPStaticAddress';
var VOICE_NODE = 'InternetGatewayDevice.Services.VoiceService.1';
var OFF_KEY = 'hgconsole';
var OFF_VAL = 'off2';
var RELOAD_MS = 60000;
var CONSOLE_VER = '2.0.0';
var ROUTER_HOST = (typeof location !== 'undefined' && location.host) ? location.host : '192.168.100.1';
var WAN_SRC = null;
var TABS = [['overview', 'Overview'], ['wifi', 'WiFi'], ['diagnostics', 'Diagnostics'], ['advanced', 'Advanced'], ['network', 'Network'], ['system', 'System'], ['super', 'Super-admin'], ['help', 'Help']];
// EACH SUBS ORDER MUST MATCH THE H2 ORDER IN THE RELATED TAB HTML
var SUBS = {
  wifi: [['radio', 'Radio'], ['stats', 'Packet stats'], ['sta', 'WiFi devices'], ['nap', 'Nearby APs']],
  diagnostics: [['conn', 'Connection diagnostics'], ['self', 'Device self-test'], ['speed', 'Speed'], ['log', 'Diagnostic log'], ['oc', 'Stock One-Click']],
  advanced: [['mac', 'MAC'], ['dhcp', 'Static DHCP'], ['lease', 'Active leases'], ['dmz', 'DMZ'], ['info', 'Advanced info'], ['fast', 'Fast Setting']],
  network: [['dns', 'DNS'], ['dhcp', 'DHCP'], ['host', 'Static DNS'], ['pm', 'Port mapping'], ['fw', 'Firewall'], ['wa', 'WLAN advanced'], ['pc', 'Parental'], ['ddns', 'DDNS'], ['upnp', 'UPnP'], ['oa', 'ONT auth'], ['prof', 'Backup profiles'], ['acl', 'Device access']],
  system: [['dev', 'Devices'], ['wan', 'WAN'], ['optic', 'Optics'], ['prov', 'Service provisioning'], ['voip', 'VoIP'], ['eth', 'Ethernet ports'], ['hn', 'HomeNet'], ['time', 'Time (SNTP)'], ['arp', 'ARP ping'], ['accounts', 'Accounts'], ['fw', 'Firmware'], ['cfg', 'Config']],
  help: [['isp', 'Report to ISP'], ['sup', 'Support'], ['lab', 'Lab endpoint'], ['expert', 'Expert mode'], ['attr', 'Attribution'], ['about', 'About']],
  super: [['cli', 'WAP CLI'], ['signal', 'WiFi signal']]
};
var DNS_PRESETS = [['AdGuard (ad blocker)', '94.140.14.14', '94.140.15.15'], ['NextDNS (ad blocker)', '45.90.28.0', '45.90.30.0'], ['Cloudflare Secure', '1.1.1.2', '1.0.0.2'], ['Quad9 (malware block)', '9.9.9.9', '149.112.112.112'], ['Google', '8.8.8.8', '8.8.4.4']];
var DDNS_PROVIDERS = ['dyndns', 'dyndns-static', 'dyndns-custom', 'qdns', 'qdns-static', 'gnudip', 'gnudip.http', 'no-ip', 'dtdns', 'easydns', 'other', 'ORAY'];
var ATTRIBUTIONS = [
  ['mtgofa/onu-app', 'https://github.com/mtgofa/onu-app', 'WLAN protocol, set.cgi, device stats, MAC filter, config up/down'],
  ['eonishi/hwrouter-cli', 'https://github.com/eonishi/hwrouter-cli', 'Fixture WanPPP/WanIP/optics, Gen1 index, PON counters'],
  ['siedgustavo/huawei-ont-stats', 'https://github.com/siedgustavo/huawei-ont-stats', 'Static DHCP, DMZ, Gen2 mapping, endpoint map'],
  ['EnochT14/ontwatch', 'https://github.com/EnochT14/ontwatch', 'stWlanInfo, stPacketInfo, stAssociatedDevice'],
  ['JohnKuruvila/Huawei-EG8141A5-ONT-API', 'https://github.com/JohnKuruvila/Huawei-EG8141A5-ONT-API', 'Mapping Gen1, ethinfo, LinkTime, LosStatus'],
  ['coolrecep/Huawei-HG8245X6-Root', 'https://github.com/coolrecep/Huawei-HG8245X6-Root', 'DNS/ALG/TR-069/firewall, self-test smart'],
  ['minzique/huawei-hg8245h5', 'https://github.com/minzique/huawei-hg8245h5', 'Web-interface auth documentation'],
  ['tpoechtrager/huawei_ont_info_fetcher', 'https://github.com/tpoechtrager/huawei_ont_info_fetcher', 'stOpticInfo labeled, 16 arguments'],
  ['anakaiti/huawei-ont-exporter', 'https://github.com/anakaiti/huawei-ont-exporter', 'Signature firmware stOpticInfo'],
  ['loiklo/huawei-onu-to-graphite', 'https://github.com/loiklo/huawei-onu-to-graphite', 'Optics Gen1 a[1..5]'],
  ['0neday (gist)', 'https://gist.github.com/0neday/131054af8765a443ee84ead9568e5803', 'Regex Gen1 MA5671'],
  ['buildyuan/openwrt-iptv-playbook', 'https://github.com/buildyuan/openwrt-iptv-playbook', 'GEInfo 4 arguments + stats order'],
  ['linserv.ru (mirror firmware)', 'https://linserv.ru/Huawei-RT-GM-2/frame.html', 'Format VoIP, provisioning, WLAN info, home network'],
  ['Huawei EKB1002013531', 'https://support.huawei.cn/enterprise/en/knowledge/EKB1002013531', 'VoIP restart behavior'],
  ['fauzanelka (gist)', 'https://gist.github.com/fauzanelka/f04f156e34291636f063e8c5c66ab124', 'Toggle IP filter HG8245H Indonesia'],
  ['NiceAustrian/a1-hybrid-box-custom-dns', 'https://github.com/NiceAustrian/a1-hybrid-box-custom-dns', 'Write DNS via console and live DHCP DNS'],
  ['jokoadhi/config-huawei-HG8145V5', 'https://github.com/jokoadhi/config-huawei-HG8145V5', 'WPS node in config XML'],
  ['jasperf/huawei-echolife-eg8145V5', 'https://github.com/jasperf/huawei-echolife-eg8145V5', 'CLI voip/sip/ping via telnet'],
  ['dalirnet/wmac', 'https://github.com/dalirnet/wmac', 'SSH via config XML'],
  ['Huawei ONT User Guide V300R019/V500R019', 'https://www.telekom.mk/content/upatstva/Huawei%20HG8145v5,%20web%20page%20guide.pdf', 'Menu tree + 8 status pages'],
  ['Huawei EKB1002063112', 'https://support.huawei.com/enterprise/en/knowledge/EKB1002063112', 'Wrong firmware version risk'],
  ['rifandyzv/huawei-router-dns-api-wrapper', 'https://github.com/rifandyzv/huawei-router-dns-api-wrapper', 'CRUD DNS HOSTS live IndiHome'],
  ['zxlawdx/acess_manager', 'https://github.com/zxlawdx/acess_manager', 'Write map for UPnP and others, from capture'],
  ['onlypfachi/hg-router-script', 'https://github.com/onlypfachi/hg-router-script', 'Gotcha RequestFile + MAC filter live'],
  ['NewFuture (blog)', 'https://blog.newfuture.cc', 'Confirmed ONT Authentication endpoint'],
  ['Telecomate (WPS guide)', 'https://telecomate.com/how-to-use-the-wps-function-of-a-huawei-ont', 'WPS in WLAN Basic V300R019'],
  ['hg/Huawei-HG8145V5-reboot', 'https://github.com/hg/Huawei-HG8145V5-reboot', 'set.cgi accoutcfg path + onttoken ontmngt.asp'],
  ['NikwaF/restart-wifi-huawei-EG8245H5', 'https://github.com/NikwaF/restart-wifi-huawei-EG8245H5', 'POST set.cgi accoutcfg EG8245H5'],
  ['s4lfanet/Genieacs-Multitab', 'https://github.com/s4lfanet/Genieacs-Multitab', 'X_HW_WebUserInfo node, web accounts'],
  ['Huawei support (change ONT login password)', 'https://consumer.huawei.com/en/support/content/en-us15806292/', 'Login password change flow + account node'],
  ['adirizka7/HG8245H5-Wrapper', 'https://github.com/adirizka7/HG8245H5-Wrapper', 'Selenium wrapper for the HG8245H5 web page'],
  ['seiry/huawei-ONT-config-decrypt-web', 'https://github.com/seiry/huawei-ONT-config-decrypt-web', 'ONT config decrypt toolkit (comparable to Lab config)'],
  ['sec-aceh/Huawei-HG8245H5-Security-Audit', 'https://github.com/sec-aceh/Huawei-HG8245H5-Security-Audit', 'HG8245H5 security audit approach'],
  ['0xWerz/hg8245h5-repeater', 'https://github.com/0xWerz/hg8245h5-repeater', 'HG8245H5 repeater service']
];
var NH_REPORT = 'Hi, reporting an internet problem.\nName: \nCustomer number: \nPhone: \nPackage: \nProblem: \nAlready restarted modem: \nLOS/PON light: \nWAN status: \nOptical RX: ';
var VOIP_ERR_ID = {
  '-': '-', '': '-',
  'ERROR_ONU_OFFLINE': 'ONT offline',
  'ERROR_WAN_NOT_CONFIGURED': 'Voice WAN not configured',
  'ERROR_WAN_IP_NOT_OBTAINED': 'WAN has no IP yet',
  'ERROR_CORENET_ADDRESS_INCORRECT': 'Wrong core address',
  'ERROR_VOICESERVICE_DISABLED': 'Voice service off',
  'ERROR_USER_NOT_CONFIGURED': 'User not configured',
  'ERROR_USER_NOT_BOUND_TO_POTS': 'User not bound to POTS',
  'ERROR_POTS_DISABLED_BY_OLT': 'POTS disabled by OLT',
  'ERROR_USER_DISABLED': 'User disabled',
  'ERROR_USER_CONFLICT': 'User conflict',
  'ERROR_REGISTRATION_AUTH_FAIL': 'Registration auth failed',
  'ERROR_REGISTRATION_TIME_OUT': 'Registration timeout',
  'ERROR_ERROR_RESPONSE_RETURNED_BY_CORENET': 'Core rejected registration',
  'ERROR_UNKNOWN': 'Unknown'
};

function $(sel, root) { return (root || document).querySelector(sel); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function plainObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
function stockLink(path, label) {
  return '<a class="btn" href="/' + esc(path) + '" target="_blank" rel="noopener">' + esc(label) + '</a>';
}

// ==PARSERS-START==
function stripBom(s) { return String(s).replace(/^﻿/, ''); }
function decodeHex(s) {
  return String(s).replace(/(?:\\x[0-9a-fA-F]{2})+/g, function (seq) {
    var bytes = seq.match(/\\x([0-9a-fA-F]{2})/g).map(function (x) { return parseInt(x.slice(2), 16); });
    try { return new TextDecoder('utf-8').decode(new Uint8Array(bytes)); }
    catch (e) { return seq; }
  });
}
function unescapeHtml(s) {
  return String(s).replace(/&(amp|lt|gt|quot|apos|nbsp|#(\d+)|#x([0-9a-fA-F]+));/g, function (_, n, d, x) {
    if (d) return String.fromCharCode(parseInt(d, 10));
    if (x) return String.fromCharCode(parseInt(x, 16));
    return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[n] || _;
  });
}
function cleanArg(s) { return decodeHex(unescapeHtml(s)); }
function splitJsArgs(s) {
  s = s || '';
  var out = [], cur = '', qc = null, bs = false;
  for (var i = 0; i < s.length; i++) {
    var c = s[i];
    if (qc) {
      if (bs) { cur += c; bs = false; }
      else if (c === '\\') { cur += c; bs = true; }
      else if (c === qc) { qc = null; cur += c; }
      else { cur += c; }
    } else {
      if (c === '"' || c === "'") { qc = c; cur += c; }
      else if (c === ',') { out.push(cur.trim()); cur = ''; }
      else { cur += c; }
    }
  }
  if (cur.trim() !== '' || s.slice(-1) === ',') out.push(cur.trim());
  return out.map(function (a) {
    if (a.length >= 2 && (a[0] === '"' || a[0] === "'") && a.slice(-1) === a[0]) {
      return a.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    }
    return a;
  });
}
function extractCalls(src, name) {
  src = src || '';
  var out = [], tag = 'new ' + name + '(', at = 0;
  while (true) {
    var i = src.indexOf(tag, at);
    if (i < 0) break;
    var j = i + tag.length, depth = 1, qc = null, bs = false;
    while (j < src.length && depth > 0) {
      var c = src[j];
      if (qc) {
        if (bs) bs = false;
        else if (c === '\\') bs = true;
        else if (c === qc) qc = null;
      } else {
        if (c === '"' || c === "'") qc = c;
        else if (c === '(') depth++;
        else if (c === ')') depth--;
      }
      j++;
    }
    out.push(src.slice(i + tag.length, j - 1));
    at = j;
  }
  return out;
}
function callArgs(src, name) {
  return extractCalls(src, name).map(function (body) {
    return splitJsArgs(body).map(cleanArg);
  });
}
function jsVar(src, name) {
  var m = new RegExp("var " + name + "\\s*=\\s*['\"]([^'\"]*)['\"]").exec(src || '');
  return m ? m[1] : '';
}
var WAN_SERVICES = ['INTERNET', 'VOICE', 'IPTV', 'MANAGEMENT', 'TR069', 'MOBILE BACKUP'];
function wanService(a, indexed) {
  if (WAN_SERVICES.indexOf(indexed) >= 0) return indexed;
  for (var i = 0; i < a.length; i++) {
    if (WAN_SERVICES.indexOf(a[i]) >= 0) return a[i];
  }
  var pool = [indexed].concat(a).join(' ');
  var m = /_(INTERNET|VOICE|IPTV|TR069|MANAGEMENT)_/.exec(pool) || /^(INTERNET|VOICE|IPTV|TR069|MANAGEMENT)_/.exec(pool);
  if (m) return m[1];
  return 'UNKNOWN';
}
function parseDevices(src) {
  var calls = callArgs(src, 'USERDeviceNew');
  if (!calls.length) calls = callArgs(src, 'USERDevice');
  var out = [];
  calls.forEach(function (a) {
    if (a.length < 10) return;
    var mac = (a[2] || '').toUpperCase();
    if (!mac) return;
    var host = a[9] || '', alias = a[13] || '';
    var online = String(a[6] || '').toLowerCase() === 'online';
    var link = a[7] || '';
    out.push({
      ip: a[1] || '', mac: mac, port: a[3] || '', link: link,
      online: online, wifi: /wifi|ssid|wlan|wl[01]/i.test(link + ' ' + (a[3] || '')),
      name: alias || (host && host !== '--' ? host : mac)
    });
  });
  var idx = {}, ded = [];
  out.forEach(function (d) {
    if (!(d.mac in idx)) { idx[d.mac] = ded.length; ded.push(d); }
    else if (d.online && !ded[idx[d.mac]].online) ded[idx[d.mac]] = d;
  });
  return ded;
}
function parseDevStats(src) {
  var map = {};
  callArgs(src, 'USERDev').forEach(function (a) {
    if (a.length < 12) return;
    var mac = (a[2] || '').toUpperCase();
    if (!mac) return;
    var online = String(a[6] || '').toLowerCase() === 'online';
    var rssi = parseInt(a[10], 10), rate = parseInt(a[11], 10);
    var parts = String(a[8] || '').split(':');
    var minutes = parts.length >= 2
      ? (parseInt(parts[parts.length - 2], 10) || 0) * 60 + (parseInt(parts[parts.length - 1], 10) || 0)
      : (parseInt(parts[0], 10) || 0);
    map[mac] = {
      rssi: online && rssi ? rssi : null,
      rate: online && rate ? rate : null,
      minutes: minutes, port: a[3] || ''
    };
  });
  return map;
}
function parseWlan(src) {
  var keys = {};
  callArgs(src, 'stPreSharedKey').forEach(function (a) {
    if (a.length >= 2 && a[0] && a[1]) keys[a[0]] = a[1];
  });
  var out = [];
  callArgs(src, 'stWlan').forEach(function (a) {
    if (a.length < 8) return;
    var domain = a[0] || '';
    if (domain.indexOf('WLANConfiguration.') < 0) return;
    var partial = a.length < 24;
    var beacon = a[7] || '', auth = a[17] || '', enc = a[16] || '';
    if (beacon === '11i') { auth = a[15] || ''; enc = a[14] || ''; }
    else if (beacon === 'WPA') { auth = a[13] || ''; enc = a[12] || ''; }
    var inst = String(domain).split('.').pop();
    // WLAN instance convention: .1 is 2.4 GHz, .2 is 5 GHz; else guess from the interface name.
    var band = inst === '2' ? '5G' : inst === '1' ? '2.4G' : (/\.2$/.test(a[23] || '') || /wl1|5[gG]/i.test(a[1] || '') ? '5G' : '2.4G');
    var pw = keys[domain + '.PreSharedKey.1'] || '';
    var masked = /^\*+$/.test(pw);
    out.push({
      domain: domain, instance: domain.split('.').pop(), partial: partial,
      band: band, ifName: a[1] || '', enabled: a[2] === '1', ssid: a[3] || '',
      advertised: a[4] === '1', deviceNum: a[5] || '', wmm: a[6] || '',
      beaconType: beacon, authMode: auth, encModes: enc,
      rekey: a[18] || '', password: masked ? '' : pw, masked: masked
    });
  });
  var seen = {}, ded = [];
  out.forEach(function (r) {
    if (!seen[r.domain]) { seen[r.domain] = r; ded.push(r); }
    else if (!seen[r.domain].password && r.password) {
      var i = ded.indexOf(seen[r.domain]);
      seen[r.domain] = r;
      ded[i] = r;
    }
  });
  return ded;
}
function canonWanStatus(s) {
  var t = String(s || '').trim();
  if (/^connected$/i.test(t)) return 'Connected';
  if (/^disconnected$/i.test(t)) return 'Disconnected';
  if (/^connecting$/i.test(t)) return 'Connecting';
  if (/^up$/i.test(t)) return 'Up';
  if (/^down$/i.test(t)) return 'Down';
  if (/^enabled$/i.test(t)) return 'Enabled';
  if (/^disabled$/i.test(t)) return 'Disabled';
  return t || 'Unknown';
}
function wanIpOk(v) { return !v || v === '-' || v === 'N/A' || validIp(v); }
function parseWan(src) {
  var out = [];
  function shift(a) {
    if (/^(Connected|Disconnected|Connecting|Down|Up|Disabled|Enabled)\b/i.test(a[3] || '')) return 0;
    if (/^(Connected|Disconnected|Connecting|Down|Up|Disabled|Enabled)\b/i.test(a[5] || '')) return 2;
    return 0;
  }
  callArgs(src, 'WanPPP').forEach(function (a) {
    if (a.length < 24) return;
    var s = shift(a);
    var ips = a.filter(function (v) {
      return /^\d{1,3}(\.\d{1,3}){3}$/.test(v) && v !== '0.0.0.0' && v.indexOf('255.') !== 0;
    });
    var user = null;
    a.forEach(function (v) { if (v.indexOf('@') >= 0) user = v; });
    var up = parseInt(a[38 + s], 10);
    var ePpp = {
      domain: a[0] || '', service: wanService(a, a[25 + s]), type: 'PPPoE',
      status: canonWanStatus(a[3 + s]), name: a[6 + s] || '', link: a[10 + s] || '',
      connType: a[11 + s] || '', ip: a[12 + s] || '', gateway: a[13 + s] || '',
      nat: a[14 + s] || '', dns: (a[16 + s] || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean),
      vlan: a[21 + s] || '', mtu: a[35 + s] || '', ac: a[36 + s] || '',
      uptime: isNaN(up) ? null : up, reason: a[4 + s] || '',
      addresses: ips, pppoe: user
    };
    if (!wanIpOk(ePpp.ip)) return;
    if (!wanIpOk(ePpp.gateway)) return;
    out.push(ePpp);
  });
  callArgs(src, 'WanIP').forEach(function (a) {
    if (a.length < 24) return;
    var s = shift(a);
    var ips = a.filter(function (v) {
      return /^\d{1,3}(\.\d{1,3}){3}$/.test(v) && v !== '0.0.0.0' && v.indexOf('255.') !== 0;
    });
    var user = null;
    a.forEach(function (v) { if (v.indexOf('@') >= 0) user = v; });
    var up = parseInt(a[41 + s], 10);
    var eIp = {
      domain: a[0] || '', service: wanService(a, a[24 + s]), type: 'IP',
      status: canonWanStatus(a[3 + s]), name: a[6 + s] || '', link: a[10 + s] || '',
      connType: a[11 + s] || '', addrType: a[12 + s] || '', ip: a[13 + s] || '',
      mask: a[14 + s] || '', gateway: a[15 + s] || '', nat: a[16 + s] || '',
      dns: (a[18 + s] || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean),
      vlan: a[19 + s] || '', mtu: a[33 + s] || '', ac: '',
      uptime: isNaN(up) ? null : up, reason: a[4 + s] || '',
      addresses: ips, pppoe: user
    };
    if (!wanIpOk(eIp.ip)) return;
    if (!wanIpOk(eIp.gateway)) return;
    if (!wanIpOk(eIp.mask)) return;
    out.push(eIp);
  });
  return out;
}
function parseWanStats(src) {
  var best = null, bestSum = -1;
  callArgs(src, 'WANStats').forEach(function (a) {
    if (a.length < 9) return;
    var up = parseInt(a[2], 10) || 0, down = parseInt(a[6], 10) || 0;
    if (up + down > bestSum) { bestSum = up + down; best = { up: up, down: down }; }
  });
  return best;
}
function parseOptic(src) {
  var o = { status: '', tx: '', rx: '', volt: '', temp: '', bias: '', vendor: '', serial: '', date: '', txwl: '', rxwl: '', range: '', los: '', linkTime: '', ponTx: null, ponRx: null };
  var calls = callArgs(src, 'stOpticInfo');
  if (calls.length && calls[0].length >= 6) {
    var a = calls[0];
    var v1 = a[1] || '';
    var gen2 = a.length >= 16 && (v1 === '' || (!/^-?\d/.test(v1) && /[a-zA-Z]/.test(v1)));
    var i = gen2 ? 1 : 0;
    if (gen2) o.status = (a[1] || '').trim();
    o.tx = (a[i + 1] || '').trim(); o.rx = (a[i + 2] || '').trim();
    o.volt = (a[i + 3] || '').trim(); o.temp = (a[i + 4] || '').trim();
    o.bias = (a[i + 5] || '').trim();
    o.vendor = (a[i + 8] || '').trim(); o.serial = (a[i + 9] || '').trim();
    o.date = (a[i + 10] || '').trim(); o.txwl = (a[i + 11] || '').trim();
    o.rxwl = (a[i + 12] || '').trim(); o.range = (a[i + 13] || '').trim();
    o.los = (a[i + 14] || '').trim();
    if (!gen2) o.status = o.los === '0' ? 'Up' : (o.rx !== '' ? 'Up' : '');
  }
  o.linkTime = jsVar(src, 'LinkTime');
  var tx = jsVar(src, 'PONTxPackets') || (/GetPONTxPackets\(\)\s*\{[^}]*return\s*'(\d+)'/.exec(src || '') || [])[1];
  var rx = jsVar(src, 'PONRxPackets') || (/GetPONRxPackets\(\)\s*\{[^}]*return\s*'(\d+)'/.exec(src || '') || [])[1];
  if (tx) o.ponTx = parseInt(tx, 10);
  if (rx) o.ponRx = parseInt(rx, 10);
  return o;
}
function parseSysInfo(src) {
  var s = { serial: '', hw: '', fw: '', model: '', uptime: null, cpu: null, mem: null };
  var calls = callArgs(src, 'stDeviceInfo');
  if (calls.length && calls[0].length >= 5) {
    s.serial = calls[0][1] || ''; s.hw = calls[0][2] || ''; s.fw = calls[0][3] || ''; s.model = calls[0][4] || '';
  }
  var up = jsVar(src, 'dev_uptime') || (/uptime='(\d+)'/.exec(src || '') || [])[1];
  if (up) { var un = parseInt(up, 10); s.uptime = isNaN(un) ? null : un; }
  var cpu = (jsVar(src, 'cpuUsed') || '').replace('%', '');
  if (cpu) { var cn = parseInt(cpu, 10); s.cpu = isNaN(cn) ? null : cn; }
  var mem = (jsVar(src, 'memUsed') || '').replace('%', '');
  if (mem) { var mn = parseInt(mem, 10); s.mem = isNaN(mn) ? null : mn; }
  if (!s.serial) s.serial = (/"SerialNumber"\s*=\s*"([^"]+)"/.exec(src || '') || [])[1] || '';
  return s;
}
function parseEth(src) {
  var ports = {};
  callArgs(src, 'GEInfo').forEach(function (a) {
    if (!a[0]) return;
    var port = String(a[0]).split('.').pop();
    var e = ports[port] || { port: port };
    if (a.length <= 4) {
      e.mode = a[1] === '1' ? 'Full' : (a[1] === '0' ? 'Half' : '');
      e.speed = a[2] === '2' ? '1000M' : (a[2] === '1' ? '100M' : (a[2] === '0' ? '10M' : ''));
      e.link = a[3] === '1' ? 'Up' : (a[3] === '0' ? 'Down' : '');
    } else {
      var labels = { 0: '-', 1: '10M', 2: '100M', 3: '1G', 4: '2.5G', 5: '10G' };
      var code = parseInt(a[2], 10);
      e.speed = labels[code] != null ? labels[code] : '';
      e.link = a[1] === '1' ? 'Up' : '';
      e.mode = '';
    }
    ports[port] = e;
  });
  callArgs(src, 'LANStats').forEach(function (a) {
    if (!a[0]) return;
    var port = String(a[0]).split('.').pop();
    var e = ports[port] || { port: port };
    if (a.length >= 13) {
      e.txP = parseInt(a[1], 10) || 0; e.txB = parseInt(a[3], 10) || 0;
      e.rxP = parseInt(a[7], 10) || 0; e.rxB = parseInt(a[9], 10) || 0;
    } else if (a.length >= 5) {
      e.txP = parseInt(a[1], 10) || 0; e.txB = parseInt(a[2], 10) || 0;
      e.rxP = parseInt(a[3], 10) || 0; e.rxB = parseInt(a[4], 10) || 0;
    }
    ports[port] = e;
  });
  return Object.keys(ports).sort().map(function (p) {
    var e = ports[p];
    return {
      port: p, mode: e.mode || '', speed: e.speed || '', link: e.link || '',
      txB: e.txB || 0, txP: e.txP || 0, rxB: e.rxB || 0, rxP: e.rxP || 0
    };
  });
}
function parseWlanInfo(src) {
  return {
    radio24: jsVar(src, 'radioEnable1'),
    radio5: jsVar(src, 'wlanEnbl'),
    chip24: jsVar(src, 'wlanChipType2G') || jsVar(src, 'wlanChipType'),
    chip5: jsVar(src, 'wlanChipType5G'),
    chan: jsVar(src, 'ChanInfo')
  };
}
function parseWlanStats(src) {
  var map = {};
  callArgs(src, 'stPacketInfo').forEach(function (a) {
    if (!a[0]) return;
    var inst = String(a[0]).split('.').pop();
    var e = map[inst] || { inst: inst };
    e.txB = parseInt(a[1], 10) || 0; e.txP = parseInt(a[2], 10) || 0;
    e.rxB = parseInt(a[3], 10) || 0; e.rxP = parseInt(a[4], 10) || 0;
    map[inst] = e;
  });
  callArgs(src, 'stStats').forEach(function (a) {
    if (!a[0]) return;
    var parts = String(a[0]).split('.');
    var inst = parts[parts.length - 2] || '';
    var e = map[inst] || { inst: inst };
    e.txE = parseInt(a[1], 10) || 0; e.rxE = parseInt(a[2], 10) || 0;
    e.txD = parseInt(a[3], 10) || 0; e.rxD = parseInt(a[4], 10) || 0;
    map[inst] = e;
  });
  return Object.keys(map).sort().map(function (k) {
    var e = map[k];
    return {
      inst: k, txB: e.txB || 0, txP: e.txP || 0, rxB: e.rxB || 0, rxP: e.rxP || 0,
      txE: e.txE || 0, rxE: e.rxE || 0, txD: e.txD || 0, rxD: e.rxD || 0
    };
  });
}
function parseStaList(src) {
  var out = [], seen = {};
  callArgs(src, 'stAssociatedDevice').forEach(function (a) {
    if (a.length < 10 || !a[1]) return;
    var mac = (a[1] || '').toUpperCase();
    if (seen[mac]) return;
    seen[mac] = 1;
    out.push({
      mac: mac, uptime: parseInt(a[2], 10) || 0, rate: a[3] || '',
      rssi: a[5] || '', noise: a[6] || '', snr: a[7] || '', quality: a[8] || '',
      antenna: a[15] || ''
    });
  });
  return out;
}
function parseNapList(src) {
  var out = [];
  callArgs(src, 'stNeighbourAP').forEach(function (a) {
    if (a.length < 12 || !a[1]) return;
    out.push({
      ssid: a[1] || '', mac: (a[2] || '').toUpperCase(), type: a[3] || '', channel: a[4] || '',
      rssi: a[5] || '', noise: a[6] || '', dtim: a[7] || '', beacon: a[8] || '',
      auth: a[9] || '', mode: a[10] || '', maxRate: a[11] || ''
    });
  });
  return out;
}
function parseMacFilter(src) {
  var list = [];
  callArgs(src, 'stMacFilter').forEach(function (a) {
    if (a.length >= 2 && a[0]) list.push({ domain: a[0], mac: (a[1] || '').toUpperCase(), alias: a[2] || '' });
  });
  var wl = jsVar(src, 'WhiteList') || ((/var WhiteList\s*=\s*['"]?(\d)/.exec(src || '') || [])[1] || '');
  return { list: list, whitelist: wl === '1' };
}
function parseDhcpStatic(src) {
  var out = [];
  callArgs(src, 'stDhcp').forEach(function (a) {
    if (a.length >= 4 && a[0]) out.push({ domain: a[0], enabled: a[1] === '1', ip: a[2] || '', mac: (a[3] || '').toUpperCase() });
  });
  return out;
}
function parseDhcpLeases(src) {
  var out = [];
  callArgs(src, 'DHCPInfo').forEach(function (a) {
    if (a.length >= 4) out.push({ host: a[1] || '', ip: a[2] || '', mac: (a[3] || '').toUpperCase(), lease: a[4] || '', type: /802/i.test(a[6] || '') ? 'wifi' : (a[6] ? 'lan' : '') });
  });
  return out;
}
function parseDmz(src) {
  var out = [];
  callArgs(src, 'stDMZInfo').forEach(function (a) {
    if (a.length >= 3 && a[0]) out.push({ domain: a[0], enabled: a[1] === '1', ip: a[2] || '' });
  });
  return out;
}
function parseSelfTest(src) {
  var labels = ['SD5113', 'WiFi', 'ExtLsw', 'Codec', 'Optics'];
  var out = [];
  callArgs(src, 'SelfTestResultClass').forEach(function (a) {
    for (var i = 1; i < a.length && i <= 8; i++) {
      out.push({ name: labels[i - 1] || ('Item ' + i), value: a[i] || '' });
    }
  });
  return out;
}
function parseOntState(src) {
  var m = /new OntStateInfo\((.*?)\)/.exec(src || '');
  var pon = jsVar(src, 'PonMode'), reg = '';
  if (m) {
    var a = splitJsArgs(m[1]).map(cleanArg);
    a.forEach(function (v) { if (/^O\d+$/.test(v)) reg = v; });
  }
  return { pon: pon, reg: reg };
}
function parseDhcpSrv(src) {
  var out = { dns1: '', dns2: '' };
  var calls = callArgs(src, 'dhcpmainst');
  if (calls.length && calls[0].length >= 19) {
    var d1 = (calls[0][16] || '').split(','), d2 = (calls[0][18] || '').split(',');
    out.dns1 = (d1[0] || '').trim(); out.dns2 = (d1[1] || d2[1] || '').trim();
  }
  return out;
}
function parseFirewall(src) {
  return jsVar(src, 'FltsecLevelx') || jsVar(src, 'Tr181FltsecLevelx') || jsVar(src, 'AdvancedLevelValue');
}
function parseAlg(src) {
  var names = ['FTP', 'TFTP', 'H323', 'PPTP', 'L2TP', 'IPSec', 'SIP', 'RTSP', 'RTCP'];
  var out = [];
  callArgs(src, 'stAlg').forEach(function (a) {
    for (var i = 1; i < a.length && i <= names.length; i++) {
      out.push({ name: names[i - 1], on: a[i] === '1' });
    }
  });
  return out;
}
function parseTr069(src) {
  var t = { enabled: '', url: '', interval: '' };
  callArgs(src, 'stCWMP').forEach(function (a) {
    if (a.length >= 8) {
      t.enabled = a[1] || ''; t.interval = a[3] || ''; t.url = a[5] || '';
    }
  });
  return t;
}
function parseProvisioning(csv) {
  var b = String(csv || '').split(',');
  var dev = (b[1] || '').trim(), olt = (b[2] || '').trim(), ems = (b[3] || '').trim(), acs = (b[4] || '').trim();
  if (dev === '' && olt === '' && ems === '' && acs === '') return null;
  var rows = [];
  rows.push(dev === '0'
    ? ['ok', 'ONT registration', 'ONT registered to OLT.']
    : ['bad', 'ONT registration', 'OLT registration timeout. Check the fiber and PON port.']);
  if (olt === '0x0') rows.push(['ok', 'OLT service config', 'OLT configured.']);
  else if (olt === '0xffffffff') rows.push(['warn', 'OLT service config', 'Waiting for OLT.']);
  else rows.push(['bad', 'OLT service config', 'Failed.']);
  if (ems === '0') rows.push(['ok', 'EMS config', 'Configured.']);
  else if (ems === '1') rows.push(['warn', 'EMS config', 'Applying config.']);
  else if (ems === '2') rows.push(['dim', 'EMS config', 'No XML configuration.']);
  else rows.push(['bad', 'EMS config', 'Failed.']);
  if (acs === '0') rows.push(['ok', 'ACS registration', 'Registered to the ACS server.']);
  else if (acs === '1') rows.push(['dim', 'ACS registration', '--.']);
  else if (acs === '2') rows.push(['warn', 'ACS registration', 'Registering.']);
  else rows.push(['bad', 'ACS registration', 'Failed.']);
  return rows;
}
function parseVoip(src) {
  var uris = {}, users = {};
  callArgs(src, 'stLineURI').forEach(function (a) {
    if (a[0]) uris[a[0].split('.').slice(0, -1).join('.')] = a[1] || '';
  });
  callArgs(src, 'stAuth').forEach(function (a) {
    if (a[0]) users[a[0].split('.').slice(0, -1).join('.')] = a[1] || '';
  });
  var regtimes = {};
  var m = /AllCodeAndReason\s*=\s*['"]([^'"]*)['"]/.exec(src || '');
  if (m) {
    m[1].split('|').forEach(function (part, i) {
      var seg = part.split('<');
      if (seg[1] && /\d/.test(seg[1])) regtimes[i + 1] = seg[1].trim();
    });
  }
  var out = [];
  callArgs(src, 'stLine').forEach(function (a) {
    if (a.length < 6 || !a[0]) return;
    var key = a[0];
    var user = users[key] || '';
    user = user.replace(/^[^:]*:/, '').replace(/@.*$/, '');
    var no = (key.match(/Line\.(\d+)/) || [])[1] || String(out.length + 1);
    out.push({
      no: no, uri: uris[key + '.SIP'] || uris[key] || '', user: user,
      pots: a[2] || no, status: a[3] || '', call: a[4] || '', regerr: a[5] || '',
      regtime: regtimes[parseInt(no, 10)] || ''
    });
  });
  return out;
}
function parseTopo(src) {
  var out = [];
  callArgs(src, 'stMenuData').forEach(function (a) {
    if (a.length >= 9) out.push({
      inst: a[0] || '', type: a[1] || '', level: a[2] || '', mac: (a[4] || '').toUpperCase(),
      speed: a[6] || '', tx: a[7] || '', rx: a[8] || ''
    });
  });
  return out;
}
function parseHomeNet(src) {
  var aps = [];
  callArgs(src, 'stApDevice').forEach(function (a) {
    if (a.length >= 6 && a[0]) aps.push({
      domain: a[0], type: a[1] || '', sn: a[2] || '', hw: a[3] || '', sw: a[4] || '',
      uptime: a[5] || '', channel: a[6] || '', online: a[8] || '', band: a[9] || ''
    });
  });
  var ssids = [];
  callArgs(src, 'stApSsid').forEach(function (a) {
    if (a.length >= 4 && a[0]) ssids.push({ domain: a[0], ssid: a[1] || '', band: a[2] || '', channel: a[3] || '' });
  });
  var plc = [];
  callArgs(src, 'stPlcAdptInfos').forEach(function (a) {
    if (a.length >= 8 && a[0]) plc.push({
      domain: a[0], name: a[1] || '', vendor: a[2] || '', sn: a[4] || '',
      hw: a[5] || '', sw: a[6] || '', mac: (a[7] || '').toUpperCase()
    });
  });
  return { aps: aps, ssids: ssids, plc: plc };
}
function parseMainPageToken(src) {
  var m = /MainPageToken\s*=\s*"([^"]+)"/.exec(src || '');
  return m ? m[1] : null;
}
function parseRandCnt(src) {
  var m = /GetRandCnt\(\)\s*\{\s*return\s*'([0-9a-fA-F]{32})'/.exec(src || '');
  return m ? m[1] : null;
}
function parseOnttoken(src) {
  var m = /id="hwonttoken"[^>]*value="([0-9a-fA-F]+)"/.exec(src || '') ||
    /name="onttoken"[^>]*value="([0-9a-fA-F]+)"/.exec(src || '');
  return m ? m[1] : null;
}
function pageTitle(src) {
  var m = /<title>([^<]*)<\/title>/i.exec(src || '');
  return m ? m[1].trim() : '';
}
function parseLoginVars(src) {
  return { fail: jsVar(src, 'FailStat'), times: jsVar(src, 'LoginTimes'), lockLeft: jsVar(src, 'LockLeftTime'), model: jsVar(src, 'ProductName') };
}
function parseErrCode(src) {
  var m = /ErrCode\s*=\s*"([^"]+)"/.exec(src || '');
  if (m) return m[1];
  m = /"result"\s*:\s*(\d+)/.exec(src || '');
  if (m) return m[1] === '0' ? '0x0' : '0x' + m[1];
  return null;
}
function parseDhcpServer(src) {
  var o = { domain: '', enabled: '', start: '', end: '', lease: '', dns1: '', dns2: '', gw: '', mask: '' };
  callArgs(src, 'dhcpmainst').forEach(function (a) {
    if (a.length < 19 || !a[0]) return;
    o.domain = a[0]; o.enabled = a[1] || ''; o.start = a[2] || ''; o.end = a[3] || '';
    o.lease = a[4] || '';
    var d1 = (a[16] || '').split(','), d2 = (a[18] || '').split(',');
    o.dns1 = (d1[0] || '').trim(); o.dns2 = (d1[1] || d2[1] || '').trim();
  });
  callArgs(src, 'stipaddr').forEach(function (a) {
    if (a.length >= 4 && a[0] && !o.gw) { o.gw = a[2] || ''; o.mask = a[3] || ''; }
  });
  return o.domain || o.dns1 ? o : null;
}
function parseDnsHosts(src) {
  var out = [];
  callArgs(src, 'DnsHostsItemClass').forEach(function (a) {
    if (a.length >= 3 && a[0]) out.push({ domain: a[0], ip: a[1] || '', name: a[2] || '' });
  });
  return out;
}
function parsePortMap(src) {
  var ports = {};
  callArgs(src, 'stPortMappingPortList').forEach(function (a) {
    if (a.length < 5 || !a[0]) return;
    var key = String(a[0]).replace(/\.X_HW_Portlist\.\d+$/, '');
    var list = ports[key] || [];
    list.push({ proto: a[1] || '', inPort: a[2] || '', exPort: a[3] || '', exSrc: a[4] || '' });
    ports[key] = list;
  });
  var out = [];
  callArgs(src, 'stPortMap').forEach(function (a) {
    if (a.length < 8 || !a[0]) return;
    out.push({
      domain: a[0], enabled: a[1] === '1', remote: a[2] || '', remoteRange: a[3] || '',
      client: a[5] || '', desc: a[6] || '', extIp: a[7] || '', ports: ports[a[0]] || []
    });
  });
  return out;
}
function parseFirewallFull(src) {
  var en = jsVar(src, 'Tr181FltsecEnable'), lv = jsVar(src, 'Tr181FltsecLevelx');
  if (en !== '' || lv !== '') return { tr181: true, enabled: en === '1', level: lv.replace(/^X_HW_/, '') };
  var legacy = jsVar(src, 'FltsecLevelx');
  if (legacy !== '') return { tr181: false, enabled: legacy !== 'Disable', level: legacy };
  return null;
}
function parseWlanAdv(src) {
  var out = [];
  callArgs(src, 'stWlanWifi').forEach(function (a) {
    if (a.length < 10 || !a[0]) return;
    out.push({
      domain: a[0], name: a[1] || '', enabled: a[2] === '1', standard: a[4] || '',
      channel: a[5] || '', power: a[6] || '', regdom: a[7] || '',
      autoch: a[8] === '1', ht20: a[9] || ''
    });
  });
  return out;
}
function parseParental(src) {
  var rules = [], templates = [];
  callArgs(src, 'ChildListClass').forEach(function (a) {
    if (a.length >= 4 && a[0]) rules.push({ domain: a[0], mac: (a[1] || '').toUpperCase(), desc: a[2] || '', tpl: a[3] || '' });
  });
  callArgs(src, 'TemplatesListClass').forEach(function (a) {
    if (a.length >= 2 && a[0]) templates.push({ domain: a[0], id: String(a[0]).split('.').pop(), name: a[1] || '' });
  });
  return { rules: rules, templates: templates };
}
function parseDdns(src) {
  var out = [];
  callArgs(src, 'stDdns').forEach(function (a) {
    if (a.length >= 6 && a[0]) out.push({
      domain: a[0], enabled: a[1] === '1', provider: a[2] || '', user: a[3] || '',
      port: a[4] || '', name: a[5] || '', host: a[6] || '',
      status: a[8] || '', err: a[9] || '', updated: a[10] || ''
    });
  });
  return out;
}
function parseUpnp(src) {
  var main = jsVar(src, 'enblMainUpnp'), slv = jsVar(src, 'enblSlvUpnp');
  var maps = callArgs(src, 'stUpnpPortMapping').length;
  if (main === '' && slv === '' && !maps) return null;
  return { main: main === '1', slv: slv === '1', maps: maps };
}
function parseOntAuth(src) {
  function inp(name) {
    var m = new RegExp('name="' + name + '"[^>]*value="([^"]*)"').exec(src || '');
    return m ? m[1] : '';
  }
  var mode = inp('Authmode');
  if (mode === '' && inp('LOIDValue') === '') return null;
  var loid = inp('LOIDValue');
  return { mode: mode,   loid: loid };
}
function parseSntp(src) {
  var calls = callArgs(src, 'stTimeInfo');
  if (!calls.length || calls[0].length < 9) return null;
  var a = calls[0];
  return {
    domain: a[0] || '', enabled: a[1] === '1', ntp1: a[2] || '', ntp2: a[3] || '',
    ntp3: a[4] || '', ntp4: a[5] || '', tz: a[6] || '', interval: a[7] || '',
    wan: a[8] || '', dst: a[9] === '1', dstStart: a[10] || '', dstEnd: a[11] || '',
    dstStartM: a[12] || '', dstEndM: a[13] || ''
  };
}
function parseArpPing(src) {
  var out = [];
  callArgs(src, 'ArpPingItem').forEach(function (a) {
    if (!a.some(function (v) { return v !== ''; })) return;
    if (a.some(function (v) { return /get(CheckVal|SelectVal|Value)\(|getElementById|document\.|function\s*\(/.test(v); })) return;
    out.push({ enabled: a[1] === '1', wan: a[2] || '', interval: a[3] || '', repeat: a[4] || '' });
  });
  return out;
}
function parseUsers(src) {
  var out = [];
  callArgs(src, 'stNormalUserInfo').forEach(function (a) {
    if (a.length >= 1 && a[0]) out.push({ name: a[0], f1: a[1] || '', f2: a[2] || '' });
  });
  return out;
}
function parseRepeater(src) {
  var calls = callArgs(src, 'stRepeaterInfo');
  if (!calls.length) return null;
  var a = calls[0];
  var on = a.some(function (v) { return v !== '' && v !== '0'; });
  return { ssid: a[0] || '', on: on };
}
function parseOntReg(src) {
  var m = /new ONTInfo\((.*?)\)/.exec(src || '');
  var ponm = /var ontPonMode\s*=\s*'([^']*)'/.exec(src || '');
  var matchm = /var ontMatchOLTStatus\s*=\s*'([^']*)'/.exec(src || '');
  if (!m && !ponm) return null;
  var id = '', status = '';
  if (m) { var a = splitJsArgs(m[1]).map(cleanArg); id = a[1] || ''; status = (a[2] || '').toUpperCase(); }
  return { id: id, status: status, pon: ponm ? ponm[1].toUpperCase() : '', match: matchm ? matchm[1] : '' };
}
function parseWps(src) {
  var map = {};
  callArgs(src, 'stWpsPin').forEach(function (a) {
    if (!a[0]) return;
    var mm = /WLANConfiguration\.(\d+)/.exec(a[0]);
    if (mm) map[mm[1]] = { method: a[1] || '', flag: a[4] || '' };
  });
  return map;
}
function cfgAttr(tag, name) {
  var m = new RegExp(name + '\\s*=\\s*"([^"]*)"').exec(tag);
  return m ? m[1] : '';
}
function xmlUnesc(s) {
  return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}
function xmlEsc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
function parseCfgUsers(xml) {
  var out = [], re = /<X_HW_WebUserInfoInstance\b((?:\s+[A-Za-z0-9_:]+="[^"]*")*)\s*\/?>/g, m;
  while ((m = re.exec(xml))) {
    var pm = cfgAttr(m[0], 'PassMode');
    out.push({ user: cfgAttr(m[0], 'UserName'), level: cfgAttr(m[0], 'UserLevel'), enabled: cfgAttr(m[0], 'Enable'), passmode: pm, locked: pm !== '0', pw: pm === '0' ? xmlUnesc(cfgAttr(m[0], 'Password')) : '', stored: xmlUnesc(cfgAttr(m[0], 'Password')), salt: cfgAttr(m[0], 'Salt'), hex: '' });
  }
  return out;
}
function cfgWifiList(xml) {
  var text = String(xml || ''), out = [];
  var re = /<WLANConfigurationInstance\b((?:\s+[A-Za-z0-9_:]+="[^"]*")*)\s*\/?>/g, m;
  while ((m = re.exec(text))) {
    var inst = cfgAttr(m[0], 'InstanceID'), ssid = xmlUnesc(cfgAttr(m[0], 'SSID'));
    var nxt = text.indexOf('<WLANConfigurationInstance', m.index + 10);
    var seg = text.slice(m.index, nxt > m.index ? Math.min(nxt, m.index + 16000) : m.index + 16000);
    var pskTag = /<PreSharedKeyInstance\b[^>]*>/.exec(seg);
    var raw = pskTag ? xmlUnesc(cfgAttr(pskTag[0], 'PreSharedKey')) : '', kp = pskTag ? xmlUnesc(cfgAttr(pskTag[0], 'KeyPassphrase')) : '';
    var plain = '';
    try { plain = raw ? (hwFieldPlain(raw) || '') : ''; } catch (e) {}
    out.push({ instance: inst, ssid: ssid, psk: plain, kp: kp });
  }
  return out;
}
function patchCfgSuperadmin(xml, user, newpass) {
  if (!/^[A-Za-z0-9!@#$_.+-]{4,32}$/.test(newpass || '')) return { ok: false, err: 'Password 4-32 chars: letters/digits/!@#$_.+-' };
  var count = 0;
  var patched = String(xml).replace(/<X_HW_WebUserInfoInstance\b((?:\s+[A-Za-z0-9_:]+="[^"]*")*)\s*\/?>/g, function (tag) {
    if (cfgAttr(tag, 'UserName') !== user || !/\sPassword\s*=/.test(tag) || !/\sPassMode\s*=/.test(tag)) return tag;
    count++;
    var t = tag.replace(/\sPassword\s*=\s*"[^"]*"/, ' Password="' + xmlEsc(newpass) + '"');
    t = t.replace(/\sSalt\s*=\s*"[^"]*"/, '');
    t = t.replace(/\sPassMode\s*=\s*"[^"]*"/, ' PassMode="0"');
    return t;
  });
  if (count !== 1) return { ok: false, err: 'Account ' + user + ' not found / format not supported' };
  if (patched.indexOf('InternetGatewayDevice') < 0) return { ok: false, err: 'Marker missing after patch' };
  return { ok: true, text: patched };
}
var SHA256_HK = null;
function sha256Tables() {
  if (SHA256_HK) return SHA256_HK;
  function isPrime(n) { if (n < 2) return false; for (var f = 2; f * f <= n; f++) if (n % f === 0) return false; return true; }
  function fracBits(n, root) { var v = Math.pow(n, 1 / root); return ((v - Math.floor(v)) * 0x100000000) | 0; }
  var H = [], K = [], n = 2;
  while (K.length < 64) { if (isPrime(n)) { if (H.length < 8) H.push(fracBits(n, 2)); K.push(fracBits(n, 3)); } n++; }
  SHA256_HK = { H: H, K: K };
  return SHA256_HK;
}
function sha256Raw(msg) {
  var T = sha256Tables(), H = T.H.slice(), K = T.K;
  var bitLen = msg.length * 8, total = msg.length + 9;
  while (total % 64 !== 0) total++;
  var b = new Uint8Array(total);
  b.set(msg, 0);
  b[msg.length] = 128;
  var hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
  b[total - 8] = (hi >>> 24) & 255; b[total - 7] = (hi >>> 16) & 255; b[total - 6] = (hi >>> 8) & 255; b[total - 5] = hi & 255;
  b[total - 4] = (lo >>> 24) & 255; b[total - 3] = (lo >>> 16) & 255; b[total - 2] = (lo >>> 8) & 255; b[total - 1] = lo & 255;
  var W = new Array(64), off, i;
  for (off = 0; off < total; off += 64) {
    var a = H[0], bb = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (i = 0; i < 64; i++) {
      var w;
      if (i < 16) { w = ((b[off + i * 4] << 24) | (b[off + i * 4 + 1] << 16) | (b[off + i * 4 + 2] << 8) | b[off + i * 4 + 3]) | 0; W[i] = w; }
      else {
        var x0 = W[i - 15], x1 = W[i - 2];
        var s0 = (((x0 << 25) | (x0 >>> 7)) ^ ((x0 << 14) | (x0 >>> 18)) ^ (x0 >>> 3)) | 0;
        var s1 = (((x1 << 15) | (x1 >>> 17)) ^ ((x1 << 13) | (x1 >>> 19)) ^ (x1 >>> 10)) | 0;
        w = (s0 + W[i - 7] + s1 + W[i - 16]) | 0;
        W[i] = w;
      }
      var ch = (e & f) ^ (~e & g);
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var S0 = (((a << 30) | (a >>> 2)) ^ ((a << 19) | (a >>> 13)) ^ ((a << 10) | (a >>> 22))) | 0;
      var S1 = (((e << 26) | (e >>> 6)) ^ ((e << 21) | (e >>> 11)) ^ ((e << 7) | (e >>> 25))) | 0;
      var t1 = (h + S1 + ch + K[i] + w) | 0;
      var t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  var out = new Uint8Array(32), k;
  for (k = 0; k < 8; k++) { out[k * 4] = (H[k] >>> 24) & 255; out[k * 4 + 1] = (H[k] >>> 16) & 255; out[k * 4 + 2] = (H[k] >>> 8) & 255; out[k * 4 + 3] = H[k] & 255; }
  return out;
}
function asciiBytes(s) { return new TextEncoder().encode(String(s)); }
function bytesToHex(u8) { var s = '', i; for (i = 0; i < u8.length; i++) { var h = u8[i].toString(16); s += h.length < 2 ? '0' + h : h; } return s; }
function hexToBytes(h) { h = String(h); var o = new Uint8Array(h.length / 2), i; for (i = 0; i < o.length; i++) o[i] = parseInt(h.substr(i * 2, 2), 16); return o; }
function sha256Hex(s) { return bytesToHex(sha256Raw(asciiBytes(s))); }
function hmacSha256(key, msg) {
  var k = key.length > 64 ? sha256Raw(key) : key;
  var kb = new Uint8Array(64); kb.set(k, 0);
  var ip = new Uint8Array(64), op = new Uint8Array(64), i;
  for (i = 0; i < 64; i++) { ip[i] = kb[i] ^ 54; op[i] = kb[i] ^ 92; }
  var inner = new Uint8Array(64 + msg.length); inner.set(ip, 0); inner.set(msg, 64);
  var ih = sha256Raw(inner);
  var outer = new Uint8Array(96); outer.set(op, 0); outer.set(ih, 64);
  return sha256Raw(outer);
}
function pbkdf2Sha256Hex(password, saltAscii, iters, dkLen) {
  var pw = asciiBytes(password), salt = asciiBytes(saltAscii);
  var out = new Uint8Array(dkLen), pos = 0, block = 1;
  while (pos < dkLen) {
    var msg = new Uint8Array(salt.length + 4);
    msg.set(salt, 0);
    msg[salt.length] = (block >>> 24) & 255; msg[salt.length + 1] = (block >>> 16) & 255; msg[salt.length + 2] = (block >>> 8) & 255; msg[salt.length + 3] = block & 255;
    var u = hmacSha256(pw, msg), t = u.slice(), i, j;
    for (i = 1; i < iters; i++) { u = hmacSha256(pw, u); for (j = 0; j < 32; j++) t[j] ^= u[j]; }
    var take = Math.min(32, dkLen - pos);
    for (j = 0; j < take; j++) out[pos++] = t[j];
    block++;
  }
  return bytesToHex(out);
}
var AES_SI = null;
function aesInvSbox() {
  if (AES_SI) return AES_SI;
  var d = [], i;
  for (i = 0; i < 256; i++) d[i] = i < 128 ? i << 1 : ((i << 1) ^ 283);
  var S = [], SI = [], x = 0, xi = 0;
  for (i = 0; i < 256; i++) {
    var sx = (xi ^ (xi << 1) ^ (xi << 2) ^ (xi << 3) ^ (xi << 4)) >>> 0;
    sx = (((sx >>> 8) ^ sx ^ 99)) & 255;
    S[x] = sx; SI[sx] = x;
    if (x === 0) { x = 1; xi = 1; }
    else {
      var x2 = d[x], x8 = d[d[d[x]]];
      x = x2 ^ d[d[d[x8 ^ x2]]];
      xi ^= d[d[xi]];
    }
  }
  AES_SI = { S: S, SI: SI };
  return AES_SI;
}
function aes256Expand(key) {
  var T = aesInvSbox(), RCON = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54], W = [], i;
  for (i = 0; i < 8; i++) W[i] = ((key[i * 4] << 24) | (key[i * 4 + 1] << 16) | (key[i * 4 + 2] << 8) | key[i * 4 + 3]) | 0;
  for (i = 8; i < 60; i++) {
    var t = W[i - 1];
    if (i % 8 === 0) {
      t = ((t << 8) | (t >>> 24)) | 0;
      t = ((T.S[(t >>> 24) & 255] << 24) | (T.S[(t >>> 16) & 255] << 16) | (T.S[(t >>> 8) & 255] << 8) | T.S[t & 255]) | 0;
      t = (t ^ (RCON[i / 8] << 24)) | 0;
    } else if (i % 8 === 4) {
      t = ((T.S[(t >>> 24) & 255] << 24) | (T.S[(t >>> 16) & 255] << 16) | (T.S[(t >>> 8) & 255] << 8) | T.S[t & 255]) | 0;
    }
    W[i] = (W[i - 8] ^ t) | 0;
  }
  return W;
}
function aesGmul(a, b) {
  var p = 0, i;
  for (i = 0; i < 8; i++) { if (b & 1) p ^= a; var hi = a & 128; a = (a << 1) & 255; if (hi) a ^= 27; b >>>= 1; }
  return p;
}
function aes256DecryptBlock(W, ct) {
  var T = aesInvSbox(), s = [], i, r, c, round, t;
  for (i = 0; i < 16; i++) s[i] = ct[i];
  function addKey(rnd) { for (c = 0; c < 4; c++) { var w = W[rnd * 4 + c]; for (r = 0; r < 4; r++) s[r + 4 * c] ^= (w >>> ((3 - r) * 8)) & 255; } }
  function invShift() {
    t = s[13]; s[13] = s[9]; s[9] = s[5]; s[5] = s[1]; s[1] = t;
    t = s[2]; s[2] = s[10]; s[10] = t; t = s[6]; s[6] = s[14]; s[14] = t;
    t = s[3]; s[3] = s[7]; s[7] = s[11]; s[11] = s[15]; s[15] = t;
  }
  function invSub() { for (i = 0; i < 16; i++) s[i] = T.SI[s[i]]; }
  addKey(14);
  for (round = 13; round >= 1; round--) {
    invShift(); invSub(); addKey(round);
    for (c = 0; c < 4; c++) {
      var a0 = s[4 * c], a1 = s[4 * c + 1], a2 = s[4 * c + 2], a3 = s[4 * c + 3];
      s[4 * c] = aesGmul(a0, 14) ^ aesGmul(a1, 11) ^ aesGmul(a2, 13) ^ aesGmul(a3, 9);
      s[4 * c + 1] = aesGmul(a0, 9) ^ aesGmul(a1, 14) ^ aesGmul(a2, 11) ^ aesGmul(a3, 13);
      s[4 * c + 2] = aesGmul(a0, 13) ^ aesGmul(a1, 9) ^ aesGmul(a2, 14) ^ aesGmul(a3, 11);
      s[4 * c + 3] = aesGmul(a0, 11) ^ aesGmul(a1, 13) ^ aesGmul(a2, 9) ^ aesGmul(a3, 14);
    }
  }
  invShift(); invSub(); addKey(0);
  return s;
}
function aes256CbcDecrypt(key, iv, ct) {
  var W = aes256Expand(key), out = new Uint8Array(ct.length), prev = iv, off, j;
  for (off = 0; off < ct.length; off += 16) {
    var blk = [];
    for (j = 0; j < 16; j++) blk[j] = ct[off + j];
    var dec = aes256DecryptBlock(W, blk);
    for (j = 0; j < 16; j++) out[off + j] = dec[j] ^ prev[j];
    prev = blk;
  }
  return out;
}
function hwTrim92(s) {
  s = String(s || '');
  if (s.length < 3 || s[0] !== '$' || s[1] !== '2' || s[s.length - 1] !== '$') return '';
  return s.slice(2, -1);
}
function hwRaw92(s) {
  var o = new Uint8Array(s.length), i, c;
  for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); o[i] = c === 126 ? 30 : c - 33; }
  return o;
}
function hwBin92(raw) {
  if (!raw || raw.length % 5 !== 0) return null;
  var o = new Uint8Array((raw.length / 5) * 4), w = 0, i, j;
  for (i = 0; i < raw.length; i += 5) {
    var v = 0, m = 1;
    for (j = 0; j < 5; j++) { v += raw[i + j] * m; m *= 93; }
    v = v >>> 0;
    o[w++] = v & 255; o[w++] = (v >>> 8) & 255; o[w++] = (v >>> 16) & 255; o[w++] = (v >>> 24) & 255;
  }
  return o;
}
function hwDecode92(s) {
  var t = hwTrim92(s);
  if (!t) return null;
  return hwBin92(hwRaw92(t));
}
var HW92_KEY = '6fc6e3436a53b6310dc09a475494ac774e7afb21b9e58fc8e58b5660e48e2498';
function hwDecryptStored92(stored) {
  var bin = hwDecode92(stored);
  if (!bin || bin.length < 32 || bin.length % 16 !== 0) return '';
  var data = bin.slice(0, bin.length - 16), iv = bin.slice(bin.length - 16);
  var pt = aes256CbcDecrypt(hexToBytes(HW92_KEY), iv, data), s = '', i;
  for (i = 0; i < pt.length; i++) s += String.fromCharCode(pt[i]);
  return /^[0-9a-f]{64}$/.test(s) ? s : '';
}
var HW1_KEY = 'b8363c9b77daed4b9abb9f2f6df5f1d5cb64975d5d3bcee8827f2f42235f9229';
var HW1_OVR = [11, 17, 23, 29];
function hwDecryptField1(encoded) {
  if (encoded.length < 24 || encoded.length % 24 !== 0) return null;
  var count = encoded.length / 24, out = new Uint8Array(count * 16), baseKey = hexToBytes(HW1_KEY), i, n;
  for (i = 0; i < count; i++) {
    var off = i * 24;
    var ct = hwBin92(hwRaw92(encoded.slice(off, off + 20)));
    if (!ct || ct.length !== 16) return null;
    var key = new Uint8Array(32); key.set(baseKey);
    var ov = hwRaw92(encoded.slice(off + 20, off + 24));
    for (n = 0; n < 4; n++) key[HW1_OVR[n]] = ov[n];
    var dec = aes256DecryptBlock(aes256Expand(key), Array.prototype.slice.call(ct));
    for (n = 0; n < 16; n++) out[i * 16 + n] = dec[n];
  }
  return out;
}
function hwDecryptField2(encoded) {
  var bin = hwBin92(hwRaw92(encoded));
  if (!bin || bin.length < 32 || bin.length % 16 !== 0) return null;
  var data = bin.slice(0, bin.length - 16), iv = bin.slice(bin.length - 16);
  return aes256CbcDecrypt(hexToBytes(HW92_KEY), iv, data);
}
function hwFieldPlain(stored) {
  var t = String(stored == null ? '' : stored).trim();
  var m = /^\$([12])([\s\S]*)\$$/.exec(t);
  if (!m) return '';
  var encoded = unescapeHtml(m[2]), bytes;
  try { bytes = m[1] === '1' ? hwDecryptField1(encoded) : hwDecryptField2(encoded); } catch (e) { return ''; }
  if (!bytes) return '';
  var end = bytes.indexOf(0); if (end < 0) end = bytes.length;
  try { return new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(0, end)); } catch (e) { return ''; }
}
var HW_CRC1 = null;
function hwCrc1Table() {
  if (HW_CRC1) return HW_CRC1;
  var t = new Uint32Array(256), i, j;
  for (i = 0; i < 256; i++) { var v = (i << 24) >>> 0; for (j = 0; j < 8; j++) v = ((v << 1) ^ ((v >>> 31) ? 0x04c11db7 : 0)) >>> 0; t[i] = v; }
  HW_CRC1 = t; return t;
}
function hwCrcCustom(bytes) {
  var tbl = hwCrc1Table(), crc = 0, offset, end, i;
  for (offset = 0; offset < bytes.length; offset += 1024) {
    end = Math.min(offset + 1024, bytes.length);
    for (i = offset; i < end; i++) crc = (((crc << 8) | bytes[i]) ^ tbl[crc >>> 24]) >>> 0;
    for (i = 0; i < 4; i++) crc = ((crc << 8) ^ tbl[crc >>> 24]) >>> 0;
  }
  return crc >>> 0;
}
var HW_CRC32 = null;
function hwCrc32Table() {
  if (HW_CRC32) return HW_CRC32;
  var t = new Uint32Array(256), i, j;
  for (i = 0; i < 256; i++) { var v = i; for (j = 0; j < 8; j++) v = ((v >>> 1) ^ ((v & 1) ? 0xedb88320 : 0)) >>> 0; t[i] = v; }
  HW_CRC32 = t; return t;
}
function hwCrc32(bytes) {
  var tbl = hwCrc32Table(), crc = 0xffffffff, i;
  for (i = 0; i < bytes.length; i++) crc = ((crc >>> 8) ^ tbl[(crc ^ bytes[i]) & 255]) >>> 0;
  return (~crc) >>> 0;
}
function hwKdf8192(iv) {
  var key = new Uint8Array(32); key.set(iv.subarray ? iv.subarray(0, 16) : iv);
  var pass = asciiBytes('hex:13395537D2730554A176799F6D56A239'), i;
  for (i = 0; i < 8192; i++) { var msg = new Uint8Array(key.length + pass.length); msg.set(key, 0); msg.set(pass, key.length); key = sha256Raw(msg); }
  return key;
}
function hwContainerGzip(u8) {
  if (!u8 || u8.length < 8 + 32 + 32) throw new Error('file too small');
  var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  if (dv.getUint32(0, true) !== 1) throw new Error('not an encrypted type-1 container');
  var payload = u8.subarray(8);
  if (hwCrcCustom(payload) !== dv.getUint32(4, true)) throw new Error('CRC mismatch, file corrupt');
  var iv = payload.subarray(0, 16), ct = payload.subarray(16, payload.length - 32), sig = payload.subarray(payload.length - 32);
  if (!ct.length || ct.length % 16 !== 0) throw new Error('invalid AES length');
  var key = hwKdf8192(iv), mac = hmacSha256(key, ct), ok = mac.length === 32, k;
  for (k = 0; k < 32; k++) if (mac[k] !== sig[k]) ok = false;
  if (!ok) throw new Error('HMAC failed, file corrupt or wrong key');
  var dec = aes256CbcDecrypt(key, iv, ct), pad = (16 - (iv[15] & 15)) & 15;
  var packed = dec.subarray(0, dec.length - pad);
  if (packed.length < 18 || packed[0] !== 0x1f || packed[1] !== 0x8b) throw new Error('content is not GZIP');
  return packed;
}
function hwDecryptContainerBytes(u8) {
  var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  if (u8.length >= 4 && dv.getUint32(0, true) === 1) return hwContainerGzip(u8);
  var magic = [0x67, 0x66, 0x63, 0x71];
  if (u8.length < 32 + 8 + 64 || magic.some(function (v, i) { return u8[i] !== v; })) throw new Error('not an encrypted XML/CFG container');
  var inner = u8.subarray(32);
  if (dv.getUint32(8, true) !== inner.length) throw new Error('CFG length mismatch');
  if (hwCrc32(inner) !== dv.getUint32(4, true)) throw new Error('outer CFG CRC failed');
  return hwContainerGzip(inner);
}
async function hwDecryptConfigXml(u8) {
  var gz = hwDecryptContainerBytes(u8);
  var ab = await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return new TextDecoder('utf-8', { fatal: false }).decode(ab);
}
function parseCfgCliUsers(xml) {
  var out = [], re = /<X_HW_CLIUserInfoInstance\b((?:\s+[A-Za-z0-9_:]+="[^"]*")*)\s*\/?>/g, m;
  while ((m = re.exec(xml))) out.push({ user: cfgAttr(m[0], 'Username'), stored: xmlUnesc(cfgAttr(m[0], 'Userpassword')), mode: cfgAttr(m[0], 'EncryptMode'), salt: cfgAttr(m[0], 'Salt'), hex: '' });
  return out;
}
function parseCfgTelnet(xml) {
  var m = /<X_HW_CLITelnetAccess\b[^>]*>/.exec(xml || '');
  return m ? { access: cfgAttr(m[0], 'Access'), port: cfgAttr(m[0], 'TelnetPort') } : null;
}
function auditFindings(users, cli, telnet, wifi, wpsOn) {
  var out = [];
  var known = { Admin: 1, Support: 1, telecomadmin: 1, root: 1, user: 1 };
  (users || []).forEach(function (u) {
    if (u.pwFound) out.push({ sev: 'high', text: 'Account ' + u.user + ' password is "' + u.pwFound + '" (in the common list). Change it in the stock UI.' });
    else if (!u.locked && u.enabled !== '0') out.push({ sev: 'mid', text: 'Account ' + u.user + ' stored in plaintext in the config.' });
    if (!known[u.user] && u.enabled !== '0') out.push({ sev: 'mid', text: 'Unknown active account: ' + u.user + '.' });
  });
  (cli || []).forEach(function (c) {
    if (c.pwFound) out.push({ sev: 'high', text: 'CLI account ' + c.user + ' password is "' + c.pwFound + '" (in the common list).' });
  });
  var supers = (users || []).filter(function (u) { return u.level === '0' && u.enabled !== '0'; }).map(function (u) { return u.user; });
  if (supers.length) out.push({ sev: 'ok', text: 'Super-admin active: ' + supers.join(', ') + '.' });
  if (telnet && telnet.access === '1') {
    var rootWeak = (cli || []).some(function (c) { return c.user === 'root' && c.pwFound; });
    out.push({ sev: rootWeak ? 'high' : 'mid', text: 'Telnet active, port ' + (telnet.port || '23') + (rootWeak ? ' and root has a common password.' : '.') });
  }
  (wifi || []).forEach(function (w) {
    if (w.psk && w.psk.length < 8) out.push({ sev: 'high', text: 'WiFi password "' + (w.ssid || w.instance) + '" is short (' + w.psk.length + ' chars).' });
  });
  if (wpsOn) out.push({ sev: 'mid', text: 'WPS on. Turn it off when unused.' });
  return out;
}
function parseRole(src) {
  var u = /var UserName = '([^']*)'/.exec(src || '');
  if (!u) return null;
  var c = /var curUserType = '([^']*)'/.exec(src || '');
  return { user: u[1], type: c ? c[1] : '' };
}
function parseStainfo(text) {
  var out = [];
  String(text || '').split(/-+\s*STA\d+\s*-+/).forEach(function (seg) {
    var o = {};
    seg.split('\n').forEach(function (ln) {
      var m = /^\s*([A-Za-z]+)\s*:\s*(.+?)\s*$/.exec(ln);
      if (m) o[m[1]] = m[2];
    });
    if (!o.MAC) return;
    var rssi = parseInt(o.RSSI, 10);
    out.push({ mac: o.MAC, ssid: o.SSID || '', band: o.Band || '', time: o.Time || '', tx: o.TxRate || '', rx: o.RxRate || '', rssi: o.RSSI || '', noise: o.Noise || '', quality: o.SingalQuality || o.SignalQuality || '', rssiNum: isNaN(rssi) ? -999 : rssi });
  });
  out.sort(function (a, b) { return b.rssiNum - a.rssiNum; });
  return out;
}
function parseAcl(src) {
  var calls = callArgs(src, 'stAclInfo');
  if (!calls.length || calls[0].length < 4 || !calls[0][0]) return null;
  var a = calls[0];
  return { domain: a[0], telnetLan: a[1] === '1', httpWifi: a[2] === '1', telnetWifi: a[3] === '1' };
}
// ==PARSERS-END==

function SessionExpired() { this.expired = true; }
function hasLoginMarkers(text) {
  if (!text) return false;
  // The router login page carries var LoginTimes; the expired-session page carries Waiting... + a JS redirect.
  if (/var LoginTimes/.test(text)) return true;
  if (text.indexOf('login.cgi') >= 0 && text.indexOf('txt_Username') >= 0) return true;
  return text.indexOf('Waiting...') >= 0 && /top\.location\.replace/.test(text);
}
function looksLoggedOut(resp, text) {
  if (hasLoginMarkers(text)) return true;
  if ((resp.status === 403 || resp.status === 401) && text.length < 2000) return true;
  if (resp.redirected && /login\.asp/i.test(resp.url || '')) return true;
  return false;
}
function fetchT(url, opt, ms) {
  var c = new AbortController();
  var to = setTimeout(function () { try { c.abort(); } catch (e) {} }, ms || 20000);
  function clean() { clearTimeout(to); }
  return fetch(url, Object.assign({}, opt, { signal: c.signal })).then(function (r) { clean(); return r; }, function (e) {
    clean();
    if (e && e.name === 'AbortError') throw new Error('timeout');
    throw e;
  });
}
async function apiText(path, body) {
  var opt = { method: body == null ? 'GET' : 'POST', credentials: 'same-origin', cache: 'no-store' };
  if (body != null) {
    opt.headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
    opt.body = body;
  }
  var resp = await fetchT('/' + path, opt);
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (!resp.ok) throw new Error('http-' + resp.status);
  return text;
}
async function fetchSmart(path) {
  var resp = await fetchT('/' + path, { credentials: 'same-origin', cache: 'no-store' });
  var text = await resp.text();
  if (hasLoginMarkers(text) || (resp.redirected && /login\.asp/i.test(resp.url || ''))) throw new SessionExpired();
  if (resp.status === 403 || resp.status === 401) {
    var r2 = await fetchT('/' + path, {
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: ''
    });
    var t2 = await r2.text();
    if (hasLoginMarkers(t2)) throw new SessionExpired();
    if (!r2.ok) throw new Error('http-' + r2.status);
    return t2;
  }
  if (!resp.ok) throw new Error('http-' + resp.status);
  return text;
}
async function pageToken(page) {
  var t = '';
  try { t = parseOnttoken(await apiText(page)); } catch (e) { if (e && e.expired) throw e; }
  if (t) return t;
  var s2 = '';
  try { s2 = await apiText(RAND_TOKEN_PAGE); } catch (e) { if (e && e.expired) throw e; return ''; }
  var t2 = parseOnttoken(s2);
  if (t2) return t2;
  var bare = stripBom(s2).trim();
  return /^[0-9a-fA-F]{16,128}$/.test(bare) ? bare : '';
}
function rethrowExpired(e) { if (e && e.expired) throw e; return ''; }
async function cgiWrite(cgiUrl, params) {
  var body = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
  var resp = await fetchT(cgiUrl, {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body
  });
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (!resp.ok) return { ok: false, code: 'http-' + resp.status, raw: text.slice(0, 120) };
  var err = parseErrCode(text);
  if (err === null) return { ok: false, code: 'unknown', raw: text.slice(0, 120) };
  return { ok: err === '0x0', code: err, raw: text.slice(0, 120) };
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
async function fetchToken() {
  var t = await apiText(RAND_PAGE, '');
  return stripBom(t).trim();
}
function b64(s) {
  var bytes = new TextEncoder().encode(s), bin = '';
  bytes.forEach(function (b) { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function realLogin(username, password, token) {
  document.cookie = 'Cookie=body:Language:english:id=-1;path=/';
  var form = document.createElement('form');
  form.method = 'POST';
  form.action = '/login.cgi';
  [['UserName', username], ['PassWord', b64(password)], ['Language', 'english'], ['x.X_HW_Token', token]]
    .forEach(function (p) {
      var input = document.createElement('input');
      input.type = 'hidden'; input.name = p[0]; input.value = p[1];
      form.appendChild(input);
    });
  document.body.appendChild(form);
  form.submit();
}
async function doLogout() {
  var token = '';
  try {
    token = parseOnttoken(await apiText(RAND_TOKEN_PAGE)) || stripBom(await apiText(RAND_PAGE, '')).trim();
  } catch (e) { token = ''; }
  var ok = false;
  try {
    var r = await fetchT('/logout.cgi?RequestFile=html/logout.html', {
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'x.X_HW_Token=' + encodeURIComponent(token)
    });
    ok = !!(r && r.ok);
  } catch (e) {}
  if (ok) { location.href = '/'; return; }
  clearInterval(reloadTimer);
  clearInterval(availTimer);
  var root = document.getElementById('hgconsole');
  if (!root) { location.href = '/'; return; }
  root.innerHTML = '<div class="panel"><div class="state"><p class="t">Logout may have failed</p><p>The router did not respond. Close the browser on a shared computer.</p><button class="btn primary" id="logout-goto">Open the router page</button></div></div>';
  var g = document.getElementById('logout-goto');
  if (g) g.addEventListener('click', function () { location.href = '/'; });
}
function wifiParams(r, ssid, password, advertised, enabled) {
  var p = {
    'y.Enable': enabled ? '1' : '0',
    'y.SSID': ssid,
    'y.SSIDAdvertisementEnabled': advertised ? '1' : '0',
    'c1.ActionType': '0',
    'c2.ActionType': '1',
    'c2.SSIDList': r.instance
  };
  function setIf(k, v) { if (v !== '' && v != null) p[k] = v; }
  if (password != null) p['k.PreSharedKey'] = password;
  setIf('y.WMMEnable', r.wmm);
  setIf('y.X_HW_AssociateNum', r.deviceNum);
  setIf('y.BeaconType', r.beaconType);
  setIf('y.X_HW_GroupRekey', r.rekey);
  if (r.beaconType === '11i') {
    setIf('y.IEEE11iAuthenticationMode', r.authMode);
    setIf('y.IEEE11iEncryptionModes', r.encModes);
  } else if (r.beaconType === 'WPA') {
    setIf('y.WPAAuthenticationMode', r.authMode);
    setIf('y.WPAEncryptionModes', r.encModes);
  } else {
    setIf('y.X_HW_WPAand11iAuthenticationMode', r.authMode);
    setIf('y.X_HW_WPAand11iEncryptionModes', r.encModes);
  }
  return p;
}
async function saveWifi(r, vals, withCover) {
  var token = '';
  try { token = await pageToken(WLAN_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('Write token not found on the WiFi page.');
  var p = wifiParams(r, vals.ssid, vals.password, vals.advertised, vals.enabled);
  var kSeg = vals.password == null ? '' : '&k=' + encodeURIComponent(r.domain + '.PreSharedKey.1');
  var q = 'c1=' + CFG_ACTION + '&y=' + encodeURIComponent(r.domain) + kSeg + '&c2=' + CFG_ACTION;
  if (withCover) q = 'c1=' + CFG_ACTION + '&w=' + encodeURIComponent(WIFI_COVER_NODE) + '&y=' + encodeURIComponent(r.domain) + kSeg + '&c2=' + CFG_ACTION;
  p['x.X_HW_Token'] = token;
  return cgiWrite('/set.cgi?' + q + '&RequestFile=' + WLAN_PAGE, p);
}
async function sendReboot() {
  var lastErr = null;
  for (var i = 0; i < RESET_PAGES.length; i++) {
    var page = RESET_PAGES[i];
    var token = '';
    try {
      token = parseOnttoken(await apiText(page)) || '';
    } catch (e) {
      if (e && e.expired) throw e;
      continue;
    }
    if (!token) continue;
    var q = page === RESET_PAGES[2]
      ? 'x=' + DBSAVE_NODE + '&y=' + RESET_NODE
      : 'x=' + RESET_NODE;
    var resp;
    try {
      resp = await fetchT('/set.cgi?' + q + '&RequestFile=' + page, {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'x.X_HW_Token=' + encodeURIComponent(token)
      });
    } catch (e) {
      return { ok: null, via: page };
    }
    var text = '';
    try { text = await resp.text(); } catch (e) { return { ok: null, via: page }; }
    if (looksLoggedOut(resp, text)) throw new SessionExpired();
    var err = parseErrCode(text);
    if (err === '0x0') return { ok: true, via: page };
    lastErr = err || ('http-' + resp.status);
  }
  return { ok: false, code: lastErr || 'unknown' };
}
async function delMacFilter(domain) {
  var token = '';
  try { token = await pageToken(MAC_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var p = { 'x.X_HW_Token': token };
  p[domain] = '';
  return cgiWrite('/html/bbsp/macfilter/del.cgi?RequestFile=' + MAC_PAGE, p);
}
async function addDhcpStatic(mac, ip) {
  var token = '';
  try { token = await pageToken(DHCPSTATIC_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/html/bbsp/dhcpstatic/add.cgi?x=' + DHCPSTATIC_NODE + '&RequestFile=' + DHCPSTATIC_PAGE,
    { 'x.Yiaddr': ip, 'x.Chaddr': mac.toLowerCase(), 'x.Enable': '1', 'x.X_HW_Token': token });
}
async function delDhcpStatic(domain) {
  var token = '';
  try { token = await pageToken(DHCPSTATIC_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var p = { 'x.X_HW_Token': token };
  p[domain] = '';
  return cgiWrite('/html/bbsp/dhcpstatic/del.cgi?RequestFile=' + DHCPSTATIC_PAGE, p);
}
async function setDmz(xNode, ip, exists, enable) {
  var token = '';
  try { token = await pageToken(DMZ_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var action = exists ? 'set.cgi' : 'add.cgi';
  return cgiWrite('/html/bbsp/dmz/' + action + '?x=' + encodeURIComponent(xNode) + '&RequestFile=' + DMZ_PAGE,
    { 'x.DMZEnable': enable ? '1' : '0', 'x.DMZHostIPAddress': ip, 'x.X_HW_Token': token });
}
async function restartVoip() {
  var token = '';
  try { token = await pageToken(VOIP_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/html/voip/status/set.cgi?x=' + VOICE_NODE + '&RequestFile=' + VOIP_PAGE,
    { 'x.X_HW_Reset': '1', 'x.X_HW_Token': token });
}
async function fetchConfigText() {
  var token = '';
  try { token = await pageToken(CFGFILE_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var resp = await fetchT('/cfgfiledown.cgi?&RequestFile=' + CFGFILE_PAGE, {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'x.X_HW_Token=' + encodeURIComponent(token)
  });
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (text.indexOf('InternetGatewayDevice') < 0 || text.length < 1000 || /onttoken|hwonttoken|login\.cgi/i.test(text)) throw new Error('bad config');
  return text;
}
function pskFromConfig(xml, instance) {
  var list = cfgWifiList(xml);
  for (var i = 0; i < list.length; i++) {
    if (list[i].instance !== String(instance)) continue;
    if (list[i].psk) return list[i].psk;
    if (list[i].kp) return list[i].kp;
    return null;
  }
  return null;
}
async function onRevealPsk(i, link) {
  var r = S.radios[i];
  if (!r) return;
  var msg = document.getElementById('msg' + i);
  var old = link.textContent;
  link.textContent = 'Reading…';
  try {
    var pw = pskFromConfig(await fetchConfigText(), r.instance);
    msg = document.getElementById('msg' + i) || msg;
    if (pw) {
      r.password = pw; r.masked = false;
      var inp = document.querySelector('#hgconsole input[data-f="password"][data-i="' + i + '"]');
      if (inp) { inp.value = pw; inp.type = 'text'; inp.placeholder = ''; setTimeout(function () { try { inp.type = 'password'; } catch (e2) {} var e3 = document.querySelector('#hgconsole [data-eye="' + i + '"]'); if (e3) { e3.classList.remove('icon-on'); e3.setAttribute('aria-pressed', 'false'); e3.setAttribute('aria-label', 'Show password'); e3.setAttribute('title', 'Show password'); e3.innerHTML = ICONS.eye; } }, 15000); }
      var eye = document.querySelector('#hgconsole [data-eye="' + i + '"]');
      if (eye) { eye.classList.add('icon-on'); eye.setAttribute('aria-pressed', 'true'); eye.setAttribute('aria-label', 'Hide password'); eye.setAttribute('title', 'Hide password'); eye.innerHTML = ICONS.eyeOff; }
      link.parentElement.textContent = 'The real password is visible from the config.';
      msg.className = 'msg ok'; msg.textContent = 'Password found in config.';
    } else {
      if (link.isConnected) link.textContent = old;
      msg.className = 'msg err'; msg.textContent = 'Password not found in config. Type one to change it.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    if (link.isConnected) link.textContent = old;
    msg = document.getElementById('msg' + i) || msg;
    msg.className = 'msg err'; msg.textContent = 'Failed to read config. Try downloading it manually.';
  }
}
async function downloadConfig() {
  var text = await fetchConfigText();
  var d = new Date();
  function p(n) { return (n < 10 ? '0' : '') + n; }
  var blob = new Blob([text], { type: 'text/xml' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'hg8245h5-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-hw_ctree.xml';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
async function downloadStaLog() {
  var token = '';
  try { token = await pageToken(WLANINFO_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var resp = await fetchT('/html/amp/wlaninfo/staeventlog.cgi?FileType=wifilog&RequestFile=' + WLANINFO_PAGE, {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'logtype=opt&x.X_HW_Token=' + encodeURIComponent(token)
  });
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (!text || text.length < 50 || /onttoken|hwonttoken|login\.cgi/i.test(text)) throw new Error('bad log');
  var blob = new Blob([text], { type: 'text/plain' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'staevent.log';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
var DNS_ORIG_KEY = 'hgconsole-dns-orig';
var LABELS_KEY = 'hgconsole-devlabels';
function devLabels() { return loadJSON(LABELS_KEY, {}) || {}; }
function devLabel(mac) { return devLabels()[(mac || '').toUpperCase()] || ''; }
var PROFILES_KEY = 'hgconsole-profiles';
function loadJSON(k, fb) {
  try {
    var v = localStorage.getItem(k);
    if (!v) return fb;
    var p = JSON.parse(v);
    if (Array.isArray(fb)) return Array.isArray(p) ? p : fb;
    if (plainObj(fb)) return plainObj(p) ? p : fb;
    return p;
  } catch (e) { return fb; }
}
function saveJSON(k, v) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
}
async function setDns(dns1, dns2) {
  var token = '';
  try { token = await pageToken(DHCPSRV_FULL_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var list = dns2 ? dns1 + ',' + dns2 : dns1;
  return cgiWrite('/set.cgi?z=InternetGatewayDevice.LANDevice.1.LANHostConfigManagement&RequestFile=' + DHCPSRV_FULL_PAGE,
    { 'z.X_HW_DNSList': list, 'x.X_HW_Token': token });
}
async function setDhcpSrv(v) {
  var token = '';
  try { token = await pageToken(DHCPSRV_FULL_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/set.cgi?m=InternetGatewayDevice.LANDevice.1.LANHostConfigManagement.IPInterface.1&z=InternetGatewayDevice.LANDevice.1.LANHostConfigManagement&RequestFile=' + DHCPSRV_FULL_PAGE,
    {
      'm.IPInterfaceIPAddress': v.gw, 'm.IPInterfaceSubnetMask': v.mask,
      'z.DHCPServerEnable': v.enable ? '1' : '0', 'z.MinAddress': v.start, 'z.MaxAddress': v.end,
      'z.DHCPLeaseTime': v.lease, 'z.X_HW_DNSList': v.dns2 ? v.dns1 + ',' + v.dns2 : v.dns1,
      'x.X_HW_Token': token
    });
}
async function addDnsHost(ip, name, reqFile) {
  var token = '';
  try { token = await pageToken(reqFile); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/add.cgi?x=InternetGatewayDevice.X_HW_DNS.HOSTS&RequestFile=' + reqFile,
    { 'x.IPAddress': ip, 'x.DomainName': name, 'x.X_HW_Token': token });
}
async function delDnsHost(domain) {
  var token = '';
  try { token = await pageToken(DNSHOSTS_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var p = { 'x.X_HW_Token': token };
  p[domain] = '';
  return cgiWrite('/del.cgi?x=InternetGatewayDevice.X_HW_DNS.HOSTS&RequestFile=' + DNSHOSTS_PAGE, p);
}
async function addPortMap(wanDomain, vals) {
  var token = '';
  try { token = await pageToken(PORTMAP_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/html/bbsp/portmapping/addcfgajax.cgi?GROUP_a_x=' + encodeURIComponent(wanDomain) + '.PortMapping&GROUP_a_ya=GROUP_a_x.X_HW_Portlist&RequestFile=' + PORTMAP_PAGE,
    {
      'GROUP_a_x.PortMappingEnabled': '1', 'GROUP_a_x.PortMappingDescription': vals.desc,
      'GROUP_a_x.InternalClient': vals.client, 'GROUP_a_x.RemoteHost': '', 'GROUP_a_x.X_HW_RemoteHostRange': '',
      'GROUP_a_ya.Protocol': vals.proto, 'GROUP_a_ya.InternalPort': vals.inPort,
      'GROUP_a_ya.ExternalPort': vals.exPort, 'x.X_HW_Token': token
    });
}
async function delPortMap(domain) {
  var token = '';
  try { token = await pageToken(PORTMAP_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var p = { 'x.X_HW_Token': token };
  p[domain] = '';
  return cgiWrite('/html/bbsp/portmapping/del.cgi?RequestFile=' + PORTMAP_PAGE, p);
}
async function setFirewall(level) {
  var fwState = (S.firewallFull && typeof S.firewallFull.enabled === 'boolean') ? S.firewallFull : null;
  if (!fwState) {
    var fresh = await verifyRead(FIREWALL_PAGE, 'FltsecLevel', parseFirewallFull).catch(rethrowExpired);
    if (!fresh || typeof fresh.enabled !== 'boolean') throw new Error('firewall-unreadable');
    S.firewallFull = fresh;
    fwState = fresh;
  }
  var token = '';
  try { token = await pageToken(FIREWALL_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/set.cgi?x=InternetGatewayDevice.X_HW_Security.Firewall&RequestFile=' + FIREWALL_PAGE,
    { 'x.Enable': fwState.enabled ? '1' : '0', 'x.Config': 'X_HW_' + level, 'x.X_HW_Token': token });
}
async function setWlanAdv(yDomain, radioN, vals) {
  var token = '';
  try { token = await pageToken(WLANADV_PAGE + (radioN === '2' ? '?5G' : '?2G')); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/set.cgi?x=' + encodeURIComponent(yDomain) + '.X_HW_AdvanceConf&y=' + encodeURIComponent(yDomain) + '&RequestFile=' + WLANADV_PAGE,
    {
      'y.Channel': vals.channel,
      'y.AutoChannelEnable': vals.autoch ? '1' : '0',
      'y.X_HW_HT20': vals.ht20, 'y.TransmitPower': vals.power,
      'y.RegulatoryDomain': vals.regdom,
      'x.X_HW_Token': token
    });
}
async function addParental(mac, desc, tpl) {
  var token = '';
  try { token = await pageToken(PARENTAL_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/add.cgi?x=InternetGatewayDevice.X_HW_Security.ParentalCtrl.MAC&RequestFile=' + PARENTAL_PAGE,
    { 'x.MACAddress': mac, 'x.Description': desc, 'x.TemplateInst': tpl, 'x.X_HW_Token': token });
}
async function delParental(domain) {
  var token = '';
  try { token = await pageToken(PARENTAL_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var p = { 'x.X_HW_Token': token };
  p[domain] = '';
  return cgiWrite('/del.cgi?RequestFile=' + PARENTAL_PAGE, p);
}
async function addDdns(wanDomain, vals) {
  var q = DDNS_PAGE + '?action=add'
    + '&service=' + encodeURIComponent(vals.provider)
    + '&iface=' + encodeURIComponent(wanDomain)
    + '&hostname=' + encodeURIComponent(vals.domain)
    + '&username=' + encodeURIComponent(vals.user)
    + '&password=' + encodeURIComponent(vals.pass)
    + '&domainname=' + encodeURIComponent(vals.domain)
    // shortcut: single GNUDip.http value for all providers, unverified on device; revisit with hardware
    + '&protocol=GNUDip.http'
    + '&serveraddr=' + encodeURIComponent(vals.host);
  var resp = await fetchT('/' + q, { credentials: 'same-origin', cache: 'no-store' });
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (!resp.ok) return { ok: false, code: 'http-' + resp.status, raw: text.slice(0, 120) };
  var err = parseErrCode(text);
  if (err === null) return { ok: false, code: 'unknown', raw: text.slice(0, 120) };
  return { ok: err === '0x0', code: err, raw: text.slice(0, 120) };
}
async function delDdns(domain) {
  var token = '';
  try { token = await pageToken(DDNS_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var p = { 'x.X_HW_Token': token };
  p[domain] = '';
  return cgiWrite('/del.cgi?RequestFile=' + DDNS_PAGE, p);
}
async function setUpnp(enable) {
  var token = '';
  try { token = await pageToken(UPNP_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var en = enable ? '1' : '0';
  var r1 = await cgiWrite('/html/bbsp/upnp/set.cgi?x=InternetGatewayDevice.X_HW_MainUPnP&RequestFile=' + UPNP_PAGE,
    { 'x.Enable': en, 'x.X_HW_Token': token });
  var token2 = '';
  try { token2 = await pageToken(UPNP_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token2) throw new Error('no token');
  var r2 = await cgiWrite('/html/bbsp/upnp/set.cgi?x=InternetGatewayDevice.X_HW_SlvUPnP&RequestFile=' + UPNP_PAGE,
    { 'x.Enable': en, 'x.X_HW_Token': token2 });
  if (!r1.ok && r1.code !== 'unknown') return r1;
  return r2;
}
function captureSettings() {
  return {
    at: Date.now(),
    dns: S.dhcpSrvFull ? [S.dhcpSrvFull.dns1, S.dhcpSrvFull.dns2] : null,
    dhcp: S.dhcpSrvFull ? {
      enable: S.dhcpSrvFull.enabled === '1', start: S.dhcpSrvFull.start, end: S.dhcpSrvFull.end,
      lease: S.dhcpSrvFull.lease, gw: S.dhcpSrvFull.gw, mask: S.dhcpSrvFull.mask,
      dns1: S.dhcpSrvFull.dns1, dns2: S.dhcpSrvFull.dns2
    } : null,
    firewall: S.firewallFull ? { level: S.firewallFull.level } : null,
    upnp: S.upnp ? { on: S.upnp.main } : null,
    wlanAdv: JSON.parse(JSON.stringify(S.wlanAdv))
  };
}
async function probePaths(paths) {
  for (var i = 0; i < paths.length; i++) {
    try {
      var t = await fetchSmart(paths[i]);
      var title = pageTitle(t);
      if (t && t.length > 200 && !/404|not found/i.test(title) && t.indexOf('Waiting...') < 0) {
        return { path: paths[i], title: title };
      }
    } catch (e) {
      if (e && e.expired) throw e;
    }
  }
  return null;
}

var ICONS = {
  globe: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>',
  wifi: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10a12 12 0 0 1 16 0"/><path d="M7 13.5a7.5 7.5 0 0 1 10 0"/><path d="M10 17a3 3 0 0 1 4 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>',
  refresh: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v4h-4"/></svg>',
  out: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/></svg>',
  eye: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="12" rx="8" ry="5"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>',
  eyeOff: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="12" rx="8" ry="5"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M4 4l16 16"/></svg>',
  home: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/></svg>',
  revert: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 3v4h4"/></svg>',
  power: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>',
  chip: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  pulse: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4l3-8 4 16 3-8h6"/></svg>',
  pencil: '<svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  lock: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  help: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.8.3-.9 1-.9 1.7"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg>',
  phone: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  term: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3"/><path d="M12 15h5"/></svg>',
  chev: '<svg class="chev" aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  sun: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>',
  moon: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  auto: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  search: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>'
};
var THEME_KEY = 'hgconsole-theme';
function sysTheme() { return (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark'; }
function themePref() { try { var p = localStorage.getItem(THEME_KEY); return (p === 'light' || p === 'dark' || p === 'auto') ? p : 'auto'; } catch (e) { return 'auto'; } }
function applyThemePref(p) { document.documentElement.setAttribute('data-theme', p === 'auto' ? sysTheme() : (p === 'light' ? 'light' : 'dark')); }
function themeLabel() { var p = themePref(); return p === 'light' ? ICONS.sun + ' Light' : p === 'dark' ? ICONS.moon + ' Dark' : ICONS.auto + ' Follow system'; }
function setTheme(p) {
  if (p !== 'light' && p !== 'dark' && p !== 'auto') p = 'auto';
  try { localStorage.setItem(THEME_KEY, p); } catch (e) {}
  applyThemePref(p);
  var b = document.getElementById('btn-theme');
  if (b) b.innerHTML = themeLabel();
}
function cycleTheme() { var p = themePref(); setTheme(p === 'dark' ? 'light' : (p === 'light' ? 'auto' : 'dark')); }

var CSS = [
  ':root{--bg:#0e1216;--panel:#161c22;--panel2:#1e262e;--line:#2a343d;--cline:#6b7682;--txt:#e4ebf1;--dim:#93a0ab;--acc:#3ddc84;--acc2:#2fb26c;--acc-ink:#05271a;--warn:#e8b046;--bad:#ef5b52;--accbg:rgba(61,220,132,.13);--accline:rgba(61,220,132,.5);--warnbg:rgba(232,176,70,.12);--warnline:rgba(232,176,70,.5);--badline:rgba(239,91,82,.5);--shadow:0 1px 2px rgba(0,0,0,.3),0 10px 26px rgba(0,0,0,.26);--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--r:10px;--r2:7px;--r3:14px;}',
  ':root[data-theme="light"]{--bg:#f4f6f8;--panel:#ffffff;--panel2:#eceff2;--line:#dde2e7;--cline:#7a8691;--txt:#18212a;--dim:#586673;--acc:#0f7a44;--acc2:#0c6338;--acc-ink:#ffffff;--warn:#8a5a0f;--bad:#be352d;--accbg:rgba(15,122,68,.10);--accline:rgba(15,122,68,.45);--warnbg:rgba(138,90,15,.10);--warnline:rgba(138,90,15,.45);--badline:rgba(190,53,45,.45);--shadow:0 1px 2px rgba(16,24,32,.08),0 10px 26px rgba(16,24,32,.10);}',
  '*{box-sizing:border-box}',
  'html,body{margin:0;padding:0;background:var(--bg);color:var(--txt);font:15px/1.55 -apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}',
  'body{transition:background-color .25s ease,color .25s ease}',
  'a{color:var(--acc)}button{font:inherit;cursor:pointer}input,select,textarea{font:inherit}',
  'select,label.check,input[type=checkbox],input[type=radio]{cursor:pointer}',
  ':focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:4px}',
  '.linkbtn{background:none;border:none;color:var(--acc);font:inherit;padding:0;text-decoration:underline;cursor:pointer;min-height:0}',
  '#hgconsole{text-align:left}',
  '.shell{display:flex;min-height:100vh;align-items:stretch}',
  '.side{width:248px;flex:none;background:var(--panel);border-right:1px solid var(--line);padding:16px 12px;position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;gap:2px}',
  '.main{flex:1;min-width:0}',
  '.wrap{max-width:1360px;margin:0 auto;padding:26px 30px 56px}',
  '.s-brand{display:flex;align-items:center;gap:11px;padding:4px 8px 16px;margin-bottom:6px;border-bottom:1px solid var(--line)}',
  '.s-brand .mark{width:38px;height:38px;flex:none;border-radius:11px;display:flex;align-items:center;justify-content:center;color:var(--acc-ink);background:var(--acc);box-shadow:var(--shadow)}',
  '.s-brand b{font-size:15px;display:block;line-height:1.25;letter-spacing:.2px}',
  '.s-brand small{display:block;color:var(--dim);font-size:12px;font-family:var(--mono);white-space:nowrap}',
  '.role-pill{display:inline-block;font-size:11px;font-weight:600;color:var(--acc);background:var(--accbg);border-radius:99px;padding:2px 9px;margin-top:5px;white-space:nowrap}',
  '.role-pill.limited{color:var(--warn);background:var(--warnbg)}',
  '.s-group{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:var(--dim);padding:14px 12px 5px;font-weight:600}',
  '.nav-btn{display:flex;align-items:center;gap:11px;width:100%;background:transparent;border:none;border-radius:var(--r2);color:var(--dim);padding:10px 12px;min-height:44px;font-weight:600;font-size:14px;text-align:left;transition:background-color .15s,color .15s}',
  '.nav-btn:hover{color:var(--txt);background:var(--panel2)}',
  '.nav-btn[aria-selected="true"]{color:var(--acc);background:var(--accbg)}',
  '.nav-btn .chev{margin-left:auto;flex:none;transition:transform .15s}',
  '.nav-btn[aria-expanded="true"] .chev{transform:rotate(90deg)}',
  '.s-subs{display:flex;flex-direction:column;gap:1px;margin:2px 0 8px 24px;padding-left:9px;border-left:1px solid var(--line)}',
  '.sub-btn{background:transparent;border:none;color:var(--dim);text-align:left;padding:7px 10px;min-height:36px;font-size:13px;border-radius:var(--r2);transition:background-color .15s,color .15s}',
  '.sub-btn:hover{color:var(--txt);background:var(--panel2)}',
  '.sub-btn[aria-current="true"]{color:var(--acc);background:var(--panel2)}',
  '.s-actions{margin-top:auto;padding-top:16px;display:flex;flex-direction:column;gap:8px}',
  '.s-actions .btn{width:100%;justify-content:flex-start}',
  '.btn{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--cline);background:var(--panel);color:var(--txt);border-radius:var(--r2);padding:8px 14px;min-height:44px;text-decoration:none;font-weight:500;transition:border-color .15s,background-color .15s,transform .05s}',
  '.btn:hover{border-color:var(--acc)}',
  'a.btn:hover{border-color:var(--acc)}',
  '.btn:active{transform:translateY(1px)}',
  '.btn.primary{background:var(--acc);border-color:var(--acc);color:var(--acc-ink);font-weight:650}',
  '.btn.primary:hover{background:var(--acc2);border-color:var(--acc2)}',
  '.btn.danger{color:var(--bad);border-color:var(--badline)}',
  '.btn.danger:hover{background:var(--bad);color:#fff;border-color:var(--bad)}',
  '.btn.small{min-height:34px;padding:5px 11px;font-size:13px}',
  '.btn:disabled{opacity:.5;cursor:not-allowed}',
  '.btn.icon-on{border-color:var(--acc);color:var(--acc)}',
  '.toolbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;align-items:center}',
  '.chip{border:1px solid var(--cline);background:var(--panel);color:var(--dim);border-radius:99px;padding:9px 16px;min-height:44px;transition:border-color .15s,background-color .15s,color .15s}',
  '.chip:hover{color:var(--txt);border-color:var(--acc)}',
  '.chip[aria-pressed="true"]{background:var(--acc);border-color:var(--acc);color:var(--acc-ink);font-weight:650}',
  '.toolbar.subnav{position:sticky;top:0;z-index:50;background:var(--bg);padding:10px 2px;border-bottom:1px solid var(--line);margin-bottom:16px;display:none}',
  '.search{margin-left:auto;background:var(--bg);border:1px solid var(--cline);border-radius:var(--r2);color:var(--txt);padding:8px 12px;min-width:220px;min-height:42px}',
  '.sel{width:100%;background:var(--bg);border:1px solid var(--cline);border-radius:var(--r2);color:var(--txt);padding:9px 12px;min-height:42px}',
  '.field input:focus,.sel:focus,.search:focus{border-color:var(--acc);outline:none}',
  'input:-webkit-autofill,input:-webkit-autofill:hover,input:-webkit-autofill:focus{-webkit-text-fill-color:var(--txt);-webkit-box-shadow:0 0 0 60px var(--bg) inset;caret-color:var(--txt)}',
  '.term{background:var(--bg);border:1px solid var(--line);border-radius:var(--r);padding:12px;font-family:var(--mono);font-size:12.5px;white-space:pre-wrap;word-break:break-word;max-height:420px;overflow:auto;margin:8px 0 0}',
  '.gauge{position:relative;width:220px;margin:6px 0 4px}',
  '.gauge-num{position:absolute;left:0;right:0;bottom:-6px;text-align:center}',
  '.gauge-num span{font-size:32px;font-weight:700;font-family:var(--mono)}',
  '.gauge-num small{display:block;color:var(--dim);font-size:12px}',
  '.strip{margin:4px 0 24px;border:1px solid var(--line);border-radius:var(--r3);background:var(--panel2);box-shadow:var(--shadow);padding:18px 20px;display:flex;gap:18px;flex-wrap:wrap;align-items:center}',
  '.strip .idx{font-family:var(--mono);font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:1px}',
  '.status{font-size:22px;font-weight:700;letter-spacing:.2px}',
  '.status.up{color:var(--acc)}.status.down{color:var(--bad)}.status.unknown{color:var(--warn)}',
  '.meta{font-family:var(--mono);font-size:13px;color:var(--dim);display:flex;gap:16px;flex-wrap:wrap}',
  '.meta b{color:var(--txt);font-weight:600}',
  '.dim{color:var(--dim)}.nowrap{white-space:nowrap}',
  'h2.sec{font-size:12px;text-transform:uppercase;letter-spacing:.8px;color:var(--dim);margin:28px 0 11px;display:flex;align-items:center;gap:9px;font-weight:700}',
  'h2.sec .n{font-family:var(--mono);color:var(--acc);background:var(--accbg);border-radius:5px;padding:1px 6px;letter-spacing:0;font-weight:600}',
  '.panel{border:1px solid var(--line);border-radius:var(--r);background:var(--panel);padding:16px 18px;box-shadow:var(--shadow)}',
  '.panel + .panel{margin-top:14px}',
  '.kv{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:10px 0 2px;font-size:14px}',
  '.kv dt{color:var(--dim);font-size:13px}',
  '.kv dd{margin:0;font-family:var(--mono);font-size:13px;word-break:break-all}',
  '.wifi-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
  '.sys-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}',
  '.radio h3{margin:0 0 2px;font-size:16px}',
  '.radio .band{font-family:var(--mono);font-size:12px;color:var(--acc)}',
  '.field{margin:10px 0}',
  '.field label{display:block;font-size:13px;color:var(--dim);margin-bottom:5px}',
  '.field input[type=text],.field input[type=password]{width:100%;background:var(--bg);border:1px solid var(--cline);border-radius:var(--r2);color:var(--txt);padding:9px 12px;min-height:42px}',
  '.row2{display:flex;gap:10px}.row2 .field{flex:1}',
  '.pw-wrap{display:flex;gap:8px}.pw-wrap input{flex:1}',
  '.check{display:flex;align-items:center;gap:9px;margin:9px 0;font-size:14px;min-height:36px}',
  '.check input{width:19px;height:19px;accent-color:var(--acc)}',
  '.formline{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-top:10px}',
  '.formline .field{margin:0;flex:1;min-width:150px}',
  '.msg{font-size:13px;margin-top:9px;min-height:20px}',
  '.msg.ok{color:var(--acc)}.msg.err{color:var(--bad)}',
  '.checkrow{display:flex;gap:12px;align-items:flex-start;padding:11px 2px;border-bottom:1px solid var(--line)}',
  '.checkrow:last-child{border-bottom:none}',
  '.checkrow .dot{flex:none;width:10px;height:10px;border-radius:99px;margin-top:6px}',
  '.dot.ok{background:var(--acc)}.dot.warn{background:var(--warn)}.dot.bad{background:var(--bad)}',
  '.checkrow b{display:block;font-size:14px}',
  '.checkrow span{color:var(--dim);font-size:13px}',
  '.attr{display:flex;gap:10px;align-items:baseline;padding:9px 2px;border-bottom:1px solid var(--line);font-size:14px}',
  '.attr:last-child{border-bottom:none}',
  '.attr a{font-family:var(--mono);font-size:13px;white-space:nowrap}',
  '.attr span{color:var(--dim);font-size:13px}',
  '.warnbox{border:1px solid var(--warnline);background:var(--warnbg);border-radius:var(--r2);padding:10px 14px;font-size:13px;color:var(--warn);margin:10px 0}',
  '.login-box{max-width:420px;margin:7vh auto 0}',
  '.login-box .panel{padding:24px}',
  '.login-box h2{margin:0 0 4px;font-size:20px}',
  '.login-box .sub{color:var(--dim);font-size:13px;margin:0 0 8px}',
  '.foot{margin-top:30px;color:var(--dim);font-size:12px;display:flex;gap:14px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:16px}',
  '.updated{font-family:var(--mono);font-size:12px;color:var(--dim)}',
  '.sig{display:inline-flex;gap:3px;align-items:flex-end;height:14px;vertical-align:-2px}',
  '.sig i{width:4px;background:var(--line);border-radius:1px}',
  '.sig i.f{background:var(--acc)}.sig i:nth-child(1){height:4px}.sig i:nth-child(2){height:7px}.sig i:nth-child(3){height:10px}.sig i:nth-child(4){height:13px}',
  'table.grid{width:100%;border-collapse:collapse;font-size:14px}',
  'table.grid th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.6px;color:var(--dim);font-weight:600;padding:9px 10px;border-bottom:1px solid var(--line)}',
  'table.grid td{padding:10px;border-bottom:1px solid var(--line);vertical-align:top}',
  'table.grid tbody tr{transition:background-color .12s}',
  'table.grid tbody tr:hover{background:var(--panel2)}',
  'table.grid tr:last-child td{border-bottom:none}',
  '.mono{font-family:var(--mono);font-size:13px}',
  '.pill{display:inline-block;font-size:12px;border:1px solid var(--line);border-radius:99px;padding:2px 10px;color:var(--dim);white-space:nowrap}',
  '.pill.on{color:var(--acc);border-color:var(--accline)}.pill.off{color:var(--dim)}.pill.warn{color:var(--warn);border-color:var(--warnline)}.pill.bad{color:var(--bad);border-color:var(--badline)}',
  '.state{padding:28px 10px;text-align:center;color:var(--dim)}',
  '.state .t{font-size:16px;color:var(--txt);margin:0 0 6px}',
  '.state p{margin:0 0 12px}',
  '.progress{height:10px;background:var(--bg);border:1px solid var(--line);border-radius:6px;overflow:hidden}',
  '.progress .bar{height:100%;background:var(--acc);width:0%;transition:width .2s}',
  '@media(max-width:900px){.shell{flex-direction:column;align-items:stretch}.side{width:auto;height:auto;position:static;border-right:none;border-bottom:1px solid var(--line);padding:12px}.s-brand{border-bottom:none;margin-bottom:0;padding-bottom:8px}.s-nav{display:flex;overflow-x:auto;gap:6px;padding-bottom:4px}.s-nav>div{display:contents}.s-group{display:none}.nav-btn{white-space:nowrap;border-radius:var(--r2)}.s-subs{display:none}.s-actions{flex-direction:row;flex-wrap:wrap}.s-actions .btn{width:auto}.wrap{padding:18px 15px 44px}.toolbar.subnav{display:flex}.btn.small{min-height:44px}}',
  '@media(max-width:760px){.wifi-grid{grid-template-columns:1fr}.sys-grid{grid-template-columns:1fr}.search{margin-left:0;width:100%}table.grid thead{display:none}table.grid tr{display:block;border:1px solid var(--line);border-radius:var(--r2);margin-bottom:10px;padding:6px 4px}table.grid tbody tr:hover{background:transparent}table.grid td{display:flex;justify-content:space-between;gap:12px;border-bottom:1px dashed var(--line)}table.grid td:last-child{border-bottom:none}table.grid td::before{content:attr(data-h);color:var(--dim);font-size:12px;text-transform:uppercase;letter-spacing:.5px}table.grid td:not([data-h])::before,table.grid td[data-h=""]::before{display:none}table.grid td[colspan]{display:block}}',
  '#hgconsole-palette{position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.5);display:flex;align-items:flex-start;justify-content:center;padding:12vh 16px 16px}',
  '.pal-box{width:100%;max-width:560px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);overflow:hidden;max-height:70vh;display:flex;flex-direction:column}',
  '.pal-input{border:none;border-bottom:1px solid var(--line);background:var(--panel);color:var(--txt);padding:14px 16px;font-size:16px;outline:none}',
  '.pal-input:focus{box-shadow:inset 0 -2px 0 var(--acc)}',
  '.pal-list{overflow-y:auto}',
  '.pal-item{display:block;width:100%;text-align:left;background:transparent;border:none;color:var(--txt);padding:11px 16px;font-size:14px;min-height:44px;cursor:pointer}',
  '.pal-item:hover,.pal-item.sel{background:var(--accbg);color:var(--acc)}',
  '.pal-empty{padding:16px;color:var(--dim);font-size:14px}',
  '::placeholder{color:var(--dim);opacity:1}',
  '@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}'
].join('\n');

function bars(rssi) {
  var n = 0;
  if (rssi != null) n = rssi >= -55 ? 4 : rssi >= -65 ? 3 : rssi >= -75 ? 2 : 1;
  var s = '<span class="sig" title="' + (rssi == null ? 'wired' : rssi + ' dBm') + '">';
  for (var i = 0; i < 4; i++) s += '<i class="' + (i < n ? 'f' : '') + '"></i>';
  return s + '</span>';
}
function fmtLease(sec) {
  var s = parseInt(sec, 10);
  if (isNaN(s) || s <= 0) return '-';
  if (s < 3600) return Math.floor(s / 60) + ' min';
  return Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min';
}
function fmtDur(min) {
  if (!min) return '-';
  if (min < 60) return min + ' min';
  var h = Math.floor(min / 60);
  return h + ' h ' + (min % 60) + ' min';
}
function fmtUptime(sec) {
  if (sec == null) return '-';
  var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60);
  if (d > 0) return d + ' d ' + h + ' h';
  if (h > 0) return h + ' h ' + m + ' min';
  return m + ' min';
}
function fmtBytes(n) {
  if (n == null) return '-';
  if (n < 1024) return n + ' B';
  var u = ['KB', 'MB', 'GB', 'TB'], v = n / 1024, i = 0;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return (v >= 100 ? Math.round(v) : v.toFixed(1)) + ' ' + u[i];
}
function now() {
  var d = new Date();
  function p(n) { return (n < 10 ? '0' : '') + n; }
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
}
function validIp(s) {
  var m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s || '');
  if (!m) return false;
  return m.slice(1).every(function (o) { return +o <= 255; });
}
function validMac(s) {
  return /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(s || '');
}
function checkLanIp(ip) {
  if (!validIp(ip) || ip === '0.0.0.0' || ip.slice(-4) === '.255' || ip.slice(-2) === '.0') return 'Invalid IP format.';
  var host = String(ROUTER_HOST || '').split(':')[0];
  if (host && ip === host) return 'That is the router address itself.';
  var base = '192.168.100';
  try {
    var hn = (typeof location !== 'undefined' && location.hostname) ? location.hostname : '';
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hn)) base = hn.split('.').slice(0, 3).join('.');
    else if (S.dhcpSrvFull && validIp(S.dhcpSrvFull.gw)) base = S.dhcpSrvFull.gw.split('.').slice(0, 3).join('.');
  } catch (e) {}
  if (ip.split('.').slice(0, 3).join('.') !== base) {
    if (!confirm('IP ' + ip + ' is outside ' + base + '.x. Continue?')) return 'Cancelled.';
  }
  return null;
}

var S = {
  tab: 'overview', loaded: {},
  devices: [], stats: {}, radios: [], wan: [], wanStats: null,
  sys: null, optic: null, eth: [], wlaninfo: null,
  mac: { list: [], whitelist: false }, dhcpStatic: [], dhcpLeases: [], dmz: [],
  ont: null, dhcpSrv: null, firewall: '', alg: [], tr069: null,
  selftest: [], support: null, fwpage: null,
  prov: null, voip: [], wlanStats: [], sta: [], staAt: '', nap: [], napAt: '',
  speed: null, speedRunning: false, lab: [], labRunning: false,
  speedAbort: null, speedStopped: false, speedControllers: null, speedLocal: null, speedPhase: '', speedHist: [], avail: [], cfgText: '', cfgName: '', cfgPatched: '', cfgUsers: [], cfgCli: [], cfgTelnet: null, crackTarget: null,
  sub: {}, role: null, telnetPw: '', navOpen: {}, speedShown: 0, speedTarget: 0, speedPeak: 0, pubip: null, dbglog: null,
  homenet: null, topo: [],
  sntp: null, arp: [], users: [], repeater: null, ontReg: null, wps: {}, acl: null,
  filter: 'all', q: '', qRaw: '', updated: '', model: 'HG8245H5',
  dns: null, dhcpSrvFull: null, dnsHosts: [], portmaps: [], firewallFull: null,
  wlanAdv: {}, parental: { rules: [], templates: [] }, ddns: [], upnp: null, ontAuth: null
};
var saving = false, booting = false, reloadTimer = null, availTimer = null;
var drafts = {};
function draftKey(t) { return (S.sub[t] && SUBS[t]) ? t + ':' + S.sub[t] : t; }
var SNAP_IDS = ['dhcp-mac', 'dhcp-ip', 'dmz-ip', 'dhcp-enable', 'wa-2G-autoch', 'wa-5G-autoch', 'dns1', 'dns2', 'dhcp-gw', 'dhcp-mask', 'dhcp-start', 'dhcp-end', 'dhcp-lease', 'host-ip', 'host-name', 'pm-desc', 'pm-client', 'pm-inport', 'pm-export', 'parental-mac', 'parental-desc', 'ddns-user', 'ddns-pass', 'ddns-domain', 'ddns-host', 'profile-name', 'pm-proto', 'fw-level', 'wa-2G-channel', 'wa-2G-ht20', 'wa-2G-power', 'wa-2G-std', 'wa-2G-regdom', 'wa-5G-channel', 'wa-5G-ht20', 'wa-5G-power', 'wa-5G-std', 'wa-5G-regdom', 'parental-tpl', 'ddns-provider', 'sntp-enable', 'sntp-ntp1', 'sntp-ntp2', 'sntp-ntp1-sel', 'sntp-ntp2-sel', 'sntp-ntp3', 'sntp-ntp4', 'sntp-wan', 'ddns-wan', 'arp-enable', 'arp-wan', 'arp-interval', 'arp-repeat', 'cfg-crack-words', 'cfg-crack-def'];

function snapTab(t) {
  var d = { qRaw: S.qRaw };
  try {
    var ae = document.activeElement;
    d._focus = ae && ae.id ? ae.id : null;
  } catch (e) { d._focus = null; }
  Array.prototype.forEach.call(document.querySelectorAll('#hgconsole [data-f]'), function (el) {
    var key = (el.getAttribute('data-dom') || el.getAttribute('data-i')) + ':' + el.getAttribute('data-f');
    d[key] = el.type === 'checkbox' ? el.checked : el.value;
  });
  SNAP_IDS.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) d[id] = el.type === 'checkbox' ? el.checked : el.value;
  });
  var k = draftKey(t);
  var got = Object.keys(d).length > 2 || d.qRaw;
  if (!got && drafts[k]) return;
  drafts[k] = d;
}
function restoreTab(t) {
  var k = draftKey(t);
  var d = drafts[k];
  if (!d) return;
  Array.prototype.forEach.call(document.querySelectorAll('#hgconsole [data-f]'), function (el) {
    var key = (el.getAttribute('data-dom') || el.getAttribute('data-i')) + ':' + el.getAttribute('data-f');
    if (!(key in d)) return;
    if (el.type === 'checkbox') el.checked = !!d[key]; else el.value = d[key];
  });
  SNAP_IDS.forEach(function (id) {
    var el = document.getElementById(id);
    if (el && d[id] != null) {
      if (el.type === 'checkbox') el.checked = !!d[id]; else el.value = d[id];
    }
  });
  var q = document.querySelector('#hgconsole #q');
  if (q && d.qRaw) q.value = d.qRaw;
  if (d._focus) { var f = document.getElementById(d._focus); if (f) f.focus(); }
  if (t !== 'wifi' && S.loaded[t]) delete drafts[k];
}
function kvHtml(rows) {
  return '<dl class="kv">' + rows.map(function (r) {
    return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>';
  }).join('') + '</dl>';
}
function emptyState(t, d) {
  return '<div class="panel"><div class="state"><p class="t">' + esc(t) + '</p><p>' + esc(d) + '</p></div></div>';
}
function inet() {
  return S.wan.filter(function (w) { return w.service === 'INTERNET'; })[0];
}

function stripHtml() {
  var w = inet();
  var cls = 'unknown', label = 'NOT READ';
  if (w) {
    if (w.status === 'Connected') { cls = 'up'; label = 'CONNECTED'; }
    else if (w.status === 'Disconnected') { cls = 'down'; label = 'DISCONNECTED'; }
  }
  var ip = w && w.addresses[0] ? w.addresses[0] : '-';
  var online = S.devices.filter(function (d) { return d.online; });
  var wifiN = online.filter(function (d) { return d.wifi; }).length;
  var traf = S.wanStats ? ' down <b>' + esc(fmtBytes(S.wanStats.down)) + '</b> up <b>' + esc(fmtBytes(S.wanStats.up)) + '</b>' : '';
  var upt = S.sys && S.sys.uptime != null ? ' uptime <b>' + esc(fmtUptime(S.sys.uptime)) + '</b>' : '';
  return '<div class="strip"><span class="idx">internet</span>' +
    '<span class="status ' + cls + '">' + label + '</span>' +
    '<div class="meta"><span>WAN IP <b>' + esc(ip) + '</b></span>' + pubIpHtml() +
    (traf ? '<span>Traffic' + traf + '</span>' : '') +
    (upt ? '<span>' + upt + '</span>' : '') +
    '<span>Devices online <b>' + online.length + '</b> (WiFi ' + wifiN + ')</span>' +
    '<span class="updated">updated ' + esc(S.updated) + '</span></div></div>';
}
function deviceRowsHtml() {
  var rows = S.devices.filter(function (d) {
    if (S.filter === 'wifi' && !d.wifi) return false;
    if (S.filter === 'lan' && d.wifi) return false;
    if (S.q) {
      var hay = (devLabel(d.mac) + ' ' + d.name + ' ' + d.ip + ' ' + d.mac).toLowerCase();
      if (hay.indexOf(S.q) < 0) return false;
    }
    return true;
  }).map(function (d) {
    var st = S.stats[d.mac] || {};
    var sig = d.wifi ? bars(st.rssi) + ' <span class="mono">' + (st.rssi == null ? '' : st.rssi + ' dBm') + '</span>' : '<span class="dim">wired</span>';
    var lbl = devLabel(d.mac);
    return '<tr><td data-h="Name">' + esc(lbl || d.name) + ' <button type="button" class="linkbtn" data-devlabel="' + esc(d.mac) + '" title="Rename device" aria-label="Rename device">' + ICONS.pencil + '</button>' + (lbl ? '<br><span class="dim" style="font-size:11px">' + esc(d.name) + '</span>' : '') + '</td>' +
      '<td data-h="IP" class="mono">' + esc(d.ip || '-') + '</td>' +
      '<td data-h="MAC" class="mono">' + esc(d.mac) + '</td>' +
      '<td data-h="Link"><span class="pill ' + (d.wifi ? 'on' : '') + '">' + esc(d.wifi ? 'WiFi' : 'Wired') + '</span></td>' +
      '<td data-h="Status"><span class="pill ' + (d.online ? 'on' : 'off') + '">' + (d.online ? 'Online' : 'Offline') + '</span></td>' +
      '<td data-h="Signal" class="nowrap">' + sig + '</td>' +
      '<td data-h="Rate" class="mono nowrap">' + (st.rate ? st.rate + ' Mbps' : '-') + '</td>' +
      '<td data-h="Duration">' + fmtDur(st.minutes) + '</td></tr>';
  }).join('');
  if (!rows) return '<div class="state"><p class="t">No matching device</p><p>Change the filter or search, or reload the list.</p></div>';
  return '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Name</th><th>IP</th><th>MAC</th><th>Link</th><th>Status</th><th>Signal</th><th>Rate</th><th>Duration</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
}
function onDevLabelEdit(btn) {
  var mac = btn.getAttribute('data-devlabel'), cell = btn.parentNode;
  if (!cell || !mac) return;
  cell.innerHTML = '<input type="text" class="sel" style="max-width:150px;min-height:42px" value="' + esc(devLabel(mac)) + '" placeholder="friendly name" aria-label="Device name">';
  var inp = cell.firstChild, done = false;
  function finish(saveIt) {
    if (done) return; done = true;
    if (saveIt) {
      var m = devLabels(), v = inp.value.trim(), key = (mac || '').toUpperCase();
      if (v) m[key] = v.slice(0, 40); else delete m[key];
      saveJSON(LABELS_KEY, m);
    }
    var dl = document.getElementById('dev-list');
    if (dl) dl.innerHTML = deviceRowsHtml();
  }
  inp.focus();
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); finish(true); } else if (e.key === 'Escape') { e.preventDefault(); finish(false); } });
  inp.addEventListener('blur', function () { finish(true); });
}
function tabOverview() {
  return (S.role && S.role.type !== '0' ? '<div class="warnbox">Signed in as ' + esc(S.role.user) + ' (limited). Some sections need a Support login: ' + ADMIN_GATED.join(', ') + '.</div>' : '') + stripHtml() +
    '<h2 class="sec"><span class="n">01</span>' + ICONS.wifi + ' Devices (' + S.devices.length + ')</h2>' +
    '<div class="panel"><div class="toolbar" role="group" aria-label="Device filter">' +
    ['all|All', 'wifi|WiFi', 'lan|Wired'].map(function (f) {
      var v = f.split('|');
      return '<button class="chip" data-filter="' + v[0] + '" aria-pressed="' + (S.filter === v[0]) + '">' + v[1] + '</button>';
    }).join('') +
    '<input class="search" id="q" type="text" placeholder="Find name, IP, MAC" value="' + esc(S.qRaw || S.q) + '" aria-label="Find device"></div>' +
    '<div id="dev-list">' + deviceRowsHtml() + '</div></div>' + availSectionHtml();
}
var QR_EXP = new Array(512), QR_LOG = new Array(256);
(function () {
  var x = 1, i;
  for (i = 0; i < 255; i++) { QR_EXP[i] = x; QR_LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
  for (i = 255; i < 512; i++) QR_EXP[i] = QR_EXP[i - 255];
})();
function qrMul(a, b) { return (a === 0 || b === 0) ? 0 : QR_EXP[QR_LOG[a] + QR_LOG[b]]; }
function qrGenPoly(n) {
  var g = [1], i, j;
  for (i = 0; i < n; i++) {
    var ng = []; for (j = 0; j <= g.length; j++) ng[j] = 0;
    for (j = 0; j < g.length; j++) { ng[j] ^= qrMul(g[j], 1); ng[j + 1] ^= qrMul(g[j], QR_EXP[i]); }
    g = ng;
  }
  return g;
}
function qrRs(data, n) {
  var gen = qrGenPoly(n), res = [], i, j;
  for (i = 0; i < n; i++) res[i] = 0;
  for (i = 0; i < data.length; i++) {
    var f = data[i] ^ res[0];
    res.shift(); res.push(0);
    for (j = 0; j < n; j++) res[j] ^= qrMul(gen[j + 1], f);
  }
  return res;
}
var QR_VER = { 1: [10, [[1, 16]]], 2: [16, [[1, 28]]], 3: [26, [[1, 44]]], 4: [18, [[2, 32]]], 5: [24, [[2, 43]]], 6: [16, [[4, 27]]], 7: [18, [[4, 31]]], 8: [22, [[2, 38], [2, 39]]], 9: [22, [[3, 36], [2, 37]]], 10: [26, [[4, 43], [1, 44]]] };
var QR_ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };
function qrDataCw(v) { var g = QR_VER[v][1], s = 0, i; for (i = 0; i < g.length; i++) s += g[i][0] * g[i][1]; return s; }
function qrPickVer(len) { var v; for (v = 1; v <= 10; v++) { var cci = v < 10 ? 8 : 16; if (4 + cci + 8 * len <= qrDataCw(v) * 8) return v; } throw new Error('qr-toolong'); }
function qrVerBits(v) { var d = v << 12, g = 0x1f25, i; for (i = 17; i >= 12; i--) if ((d >> i) & 1) d ^= g << (i - 12); return (v << 12) | (d & 0xfff); }
function qrMatrix(text) {
  var bytes = [], i, j, r, c;
  var en = new TextEncoder().encode(text);
  for (i = 0; i < en.length; i++) bytes.push(en[i]);
  var v = qrPickVer(bytes.length), size = 17 + v * 4;
  var bits = [];
  function pushBits(val, nb) { var k; for (k = nb - 1; k >= 0; k--) bits.push((val >> k) & 1); }
  pushBits(4, 4); pushBits(bytes.length, v < 10 ? 8 : 16);
  for (i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
  var cap = qrDataCw(v) * 8;
  for (i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  var padv = [0xec, 0x11], pi = 0;
  while (bits.length < cap) { pushBits(padv[pi % 2], 8); pi++; }
  var dcw = []; for (i = 0; i < bits.length; i += 8) { var b = 0; for (j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; dcw.push(b); }
  var ver = QR_VER[v], ecN = ver[0], groups = ver[1], blocks = [], pos = 0;
  for (i = 0; i < groups.length; i++) for (j = 0; j < groups[i][0]; j++) { var dd = dcw.slice(pos, pos + groups[i][1]); pos += groups[i][1]; blocks.push({ d: dd, e: qrRs(dd, ecN) }); }
  var maxD = 0; for (i = 0; i < blocks.length; i++) if (blocks[i].d.length > maxD) maxD = blocks[i].d.length;
  var cw = [];
  for (i = 0; i < maxD; i++) for (j = 0; j < blocks.length; j++) if (i < blocks[j].d.length) cw.push(blocks[j].d[i]);
  for (i = 0; i < ecN; i++) for (j = 0; j < blocks.length; j++) cw.push(blocks[j].e[i]);
  var m = [], fn = [];
  for (r = 0; r < size; r++) { m[r] = []; fn[r] = []; for (c = 0; c < size; c++) { m[r][c] = 0; fn[r][c] = false; } }
  function setf(rr, cc, val) { m[rr][cc] = val; fn[rr][cc] = true; }
  function finder(r0, c0) {
    var rr, cc, p, q2;
    for (p = -1; p <= 7; p++) for (q2 = -1; q2 <= 7; q2++) {
      rr = r0 + p; cc = c0 + q2; if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
      var inSq = p >= 0 && p <= 6 && q2 >= 0 && q2 <= 6;
      var ring = (p === 0 || p === 6 || q2 === 0 || q2 === 6);
      var core = p >= 2 && p <= 4 && q2 >= 2 && q2 <= 4;
      setf(rr, cc, inSq && (ring || core) ? 1 : 0);
    }
  }
  finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
  for (i = 8; i < size - 8; i++) { setf(6, i, i % 2 === 0 ? 1 : 0); setf(i, 6, i % 2 === 0 ? 1 : 0); }
  var ap = QR_ALIGN[v], last = ap.length - 1, dr, dc;
  for (i = 0; i < ap.length; i++) for (j = 0; j < ap.length; j++) {
    if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) continue;
    for (dr = -2; dr <= 2; dr++) for (dc = -2; dc <= 2; dc++) { var rg = Math.max(Math.abs(dr), Math.abs(dc)); setf(ap[i] + dr, ap[j] + dc, (rg === 0 || rg === 2) ? 1 : 0); }
  }
  setf(size - 8, 8, 1);
  for (i = 0; i <= 8; i++) { fn[8][i] = true; fn[i][8] = true; }
  for (i = 0; i < 8; i++) { fn[8][size - 1 - i] = true; fn[size - 1 - i][8] = true; }
  if (v >= 7) for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) { fn[size - 11 + j][i] = true; fn[i][size - 11 + j] = true; }
  var bitIdx = 0, total = cw.length * 8, col = size - 1, up = true;
  while (col > 0) {
    if (col === 6) col--;
    for (i = 0; i < size; i++) {
      var row = up ? size - 1 - i : i, cp;
      for (cp = 0; cp < 2; cp++) {
        var cc2 = col - cp; if (fn[row][cc2]) continue;
        var bit = bitIdx < total ? (cw[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1 : 0; bitIdx++;
        if ((row + cc2) % 2 === 0) bit ^= 1;
        m[row][cc2] = bit;
      }
    }
    col -= 2; up = !up;
  }
  var fmt = 0x5412, fp = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
  function fb(k) { return (fmt >> (14 - k)) & 1; }
  for (i = 0; i < 15; i++) m[fp[i][0]][fp[i][1]] = fb(i);
  for (i = 0; i < 7; i++) m[size - 1 - i][8] = fb(i);
  for (i = 7; i < 15; i++) m[8][size - 15 + i] = fb(i);
  m[size - 8][8] = 1;
  if (v >= 7) { var vi = qrVerBits(v); for (i = 0; i < 18; i++) { var vb = (vi >> i) & 1, a = Math.floor(i / 3), b2 = i % 3; m[size - 11 + b2][a] = vb; m[a][size - 11 + b2] = vb; } }
  return { size: size, m: m };
}
function wifiEsc(s) { return String(s == null ? '' : s).replace(/([\\;,:"])/g, '\\$1'); }
function wifiQrSvg(ssid, pass, open, wep) {
  var payload = 'WIFI:T:' + (open ? 'nopass' : (wep ? 'WEP' : 'WPA')) + ';S:' + wifiEsc(ssid) + ';' + (open ? '' : 'P:' + wifiEsc(pass) + ';') + ';';
  var qr = qrMatrix(payload), n = qr.size, q = 4, dim = n + 2 * q, cell = 8, rects = '', r, c;
  for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (qr.m[r][c]) rects += '<rect x="' + ((c + q) * cell) + '" y="' + ((r + q) * cell) + '" width="' + cell + '" height="' + cell + '"/>';
  var px = dim * cell;
  return '<svg viewBox="0 0 ' + px + ' ' + px + '" width="240" height="240" role="img" aria-label="WiFi QR code" style="max-width:100%;height:auto;background:#fff;border-radius:8px" shape-rendering="crispEdges"><g fill="#000">' + rects + '</g></svg>';
}
function onWifiQr(i) {
  var r = S.radios[i];
  if (!r) return;
  var box = document.getElementById('qr-box-' + i);
  if (!box) return;
  if (box.firstChild) { box.innerHTML = ''; return; }
  var ssid = String(field(i, 'ssid') || r.ssid || '');
  var pass = String(field(i, 'password') || '');
  var bcn = r.beaconType || '';
  var wep = /WEP|Basic/i.test(bcn + ' ' + (r.authMode || '') + ' ' + (r.encModes || ''));
  var open = !/11i|WPA/i.test(bcn) && !wep;
  if (!ssid) { box.innerHTML = '<p class="msg err">SSID is empty.</p>'; return; }
  if (!open && !pass) { box.innerHTML = '<p class="msg err">Password unknown (hidden by the router). Enter it first to build a QR.</p>'; return; }
  try {
    box.innerHTML = wifiQrSvg(ssid, pass, open, wep) + '<p class="dim" style="font-size:12px;margin:6px 0 0">Scan with a phone camera to connect to ' + esc(ssid) + '. This QR holds the WiFi password, do not share it if the network is private.</p>';
  } catch (e) { box.innerHTML = '<p class="msg err">Failed to build QR (SSID or password too long).</p>'; }
}
function tabWifi() {
  var wifiHtml = S.radios.length ? S.radios.map(function (r, i) {
    return '<div class="panel radio"><h3>' + esc(r.ssid || '(no name)') + '</h3>' +
      '<div class="band">' + esc(r.band) + ' GHz · ' + esc(r.ifName) + ' · ' + esc(r.beaconType) + (r.partial ? ' · partial' : '') + '</div>' +
      '<div class="field"><label for="ssid' + i + '">WiFi name (SSID)</label>' +
      '<input type="text" id="ssid' + i + '" data-i="' + i + '" data-dom="' + esc(r.domain) + '" data-f="ssid" value="' + esc(r.ssid) + '" maxlength="32"></div>' +
      '<div class="field"><label for="pw' + i + '">WiFi password</label>' +
      '<div class="pw-wrap"><input type="password" id="pw' + i + '" data-i="' + i + '" data-dom="' + esc(r.domain) + '" data-f="password" value="' + esc(r.password) + '" autocomplete="off" placeholder="' + (r.masked ? 'Hidden by router' : '') + '">' +
      '<button class="btn" data-eye="' + i + '" title="Show password" aria-label="Show password">' + ICONS.eye + '</button></div>' +
      (r.masked ? '<p class="dim" style="font-size:12px;margin:6px 0 0">The router hides the real password. Leave blank to keep it. <button type="button" class="linkbtn" data-reveal="' + i + '">Show from config</button></p>' : '') + '</div>' +
      '<div class="row2"><label class="check"><input type="checkbox" data-i="' + i + '" data-dom="' + esc(r.domain) + '" data-f="advertised"' + (r.advertised ? ' checked' : '') + '> Show SSID</label>' +
      '<label class="check"><input type="checkbox" data-i="' + i + '" data-dom="' + esc(r.domain) + '" data-f="enabled"' + (r.enabled ? ' checked' : '') + '> Radio on</label></div>' +
      (S.wps[r.instance] ? '<div class="band dim">WPS: ' + esc(S.wps[r.instance].method || '-') + '</div>' : '') +
      '<button class="btn primary" data-save="' + i + '">Save</button> <button class="btn" data-pbc="' + i + '">Start PBC</button> <button class="btn" data-qr="' + i + '">Show QR code</button>' +
      '<div id="qr-box-' + i + '" style="margin-top:10px"></div>' +
      '<div class="msg" id="msg' + i + '"></div></div>';
  }).join('') : '';
  var chanLine = S.wlaninfo && S.wlaninfo.chan
    ? '<div class="panel" style="margin-bottom:14px"><span class="mono dim">Channel: ' + esc(S.wlaninfo.chan) + '</span></div>' : '';
  var out = '';
  if (!S.radios.length) {
    out += emptyState('WiFi data not read', 'The router did not return the radio list. Try reloading, or change via the stock UI.');
  } else {
    out += chanLine + '<div class="wifi-grid">' + wifiHtml + '</div>';
  }
  var statRows = S.wlanStats.map(function (st) {
    var r = S.radios.filter(function (x) { return x.instance === st.inst; })[0];
    return '<tr><td data-h="SSID">' + esc(r ? r.ssid : 'SSID ' + st.inst) + '</td>' +
      '<td data-h="RX" class="mono">' + esc(fmtBytes(st.rxB)) + ' / ' + st.rxP + ' pkt</td>' +
      '<td data-h="RX err" class="mono">' + st.rxE + ' / ' + st.rxD + '</td>' +
      '<td data-h="TX" class="mono">' + esc(fmtBytes(st.txB)) + ' / ' + st.txP + ' pkt</td>' +
      '<td data-h="TX err" class="mono">' + st.txE + ' / ' + st.txD + '</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">st</span> Packet stats</h2><div class="panel">' +
    (statRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>SSID</th><th>RX</th><th>RX err/drop</th><th>TX</th><th>TX err/drop</th></tr></thead><tbody>' + statRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not read</p><p>Packet stats were not returned.</p></div>') + '</div>';
  var staRows = S.sta.map(function (d) {
    return '<tr><td data-h="MAC" class="mono">' + esc(d.mac) + '</td>' +
      '<td data-h="Duration">' + fmtDur(Math.floor(d.uptime / 60)) + '</td>' +
      '<td data-h="Rate" class="mono nowrap">' + esc(d.rate ? d.rate + ' Mbps' : '-') + '</td>' +
      '<td data-h="Signal" class="nowrap">' + bars(parseInt(d.rssi, 10) || null) + ' <span class="mono">' + esc(d.rssi ? d.rssi + ' dBm' : '') + '</span></td>' +
      '<td data-h="Quality">' + esc(d.quality || '-') + '</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">sta</span> WiFi devices (STA)' + (S.staAt ? ' <span class="updated">searched ' + esc(S.staAt) + '</span>' : '') + '</h2><div class="panel">' +
    '<div class="toolbar"><button class="btn" id="sta-q">Scan WiFi devices</button></div><div class="msg" id="sta-msg"></div>' +
    (staRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>MAC</th><th>Duration</th><th>Rate</th><th>Signal</th><th>Quality</th></tr></thead><tbody>' + staRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not searched yet</p><p>Press Scan WiFi devices to refresh this list.</p></div>') + '</div>';
  var napRows = S.nap.map(function (d) {
    return '<tr><td data-h="SSID">' + esc(d.ssid || '-') + '</td>' +
      '<td data-h="MAC" class="mono">' + esc(d.mac) + '</td>' +
      '<td data-h="Channel" class="mono">' + esc(d.channel) + '</td>' +
      '<td data-h="Signal" class="mono">' + esc(d.rssi ? d.rssi + ' dBm' : '-') + '</td>' +
      '<td data-h="Auth">' + esc(d.auth || '-') + '</td>' +
      '<td data-h="Mode">' + esc(d.mode || '-') + '</td>' +
      '<td data-h="Max" class="mono">' + esc(d.maxRate || '-') + '</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">nap</span> Nearby APs' + (S.napAt ? ' <span class="updated">searched ' + esc(S.napAt) + '</span>' : '') + '</h2><div class="panel">' +
    '<div class="warnbox">Scanning nearby APs can briefly drop all STA connections.</div>' +
    '<div class="toolbar"><button class="btn" id="nap-q">Scan nearby APs</button><button class="btn" id="sta-log">Download STA log</button></div><div class="msg" id="nap-msg"></div>' +
    (napRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>SSID</th><th>MAC</th><th>Channel</th><th>Signal</th><th>Auth</th><th>Mode</th><th>Max</th></tr></thead><tbody>' + napRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not scanned yet</p><p>Press Scan nearby APs to see nearby APs.</p></div>') + '</div>';
  return out;
}
function diagChecks() {
  var out = [];
  var w = inet();
  if (!w) out.push(['bad', 'Internet connection', 'WAN status not read. Check the System tab or the stock UI.']);
  else if (w.status === 'Connected') out.push(['ok', 'Internet connection', 'INTERNET connected' + (w.addresses[0] ? ', IP ' + w.addresses[0] : '') + '.']);
  else out.push(['bad', 'Internet connection', 'INTERNET ' + w.status + '. Check the fiber and your bill.']);
  if (S.optic && S.optic.rx !== '') {
    var rx = parseFloat(S.optic.rx);
    if (isNaN(rx)) out.push(['warn', 'Optical RX', 'Value not read.']);
    else if (rx >= -25) out.push(['ok', 'Optical RX', rx + ' dBm, within normal range.']);
    else if (rx >= -28) out.push(['warn', 'Optical RX', rx + ' dBm, weak. Check the connector and fiber.']);
    else out.push(['bad', 'Optical RX', rx + ' dBm, too weak. Contact your ISP.']);
  } else out.push(['warn', 'Optical RX', 'Optics data not read.']);
  var online = S.devices.filter(function (d) { return d.online; }).length;
  out.push(online ? ['ok', 'Devices online', online + ' devices connected.'] : ['warn', 'Devices online', 'No device detected.']);
  if (S.sys && S.sys.cpu != null) {
    out.push(S.sys.cpu < 90 ? ['ok', 'Router CPU', S.sys.cpu + '%.'] : ['warn', 'Router CPU', S.sys.cpu + '%, high.']);
  }
  return out;
}
function tabDiagnostics() {
  var rawChecks = diagChecks();
  var hasBad = rawChecks.some(function (c) { return c[0] === 'bad'; });
  var checks = rawChecks.map(function (c) {
    return '<div class="checkrow"><span class="dot ' + c[0] + '"></span><div><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span></div></div>';
  }).join('');
  var self = '';
  if (S.selftest.length) {
    self = '<h2 class="sec"><span class="n">b</span> Device self-test</h2><div class="panel">' + S.selftest.map(function (t) {
      var v = String(t.value || '');
      var cls = /^(pass|ok|success|1)$/i.test(v) ? 'on' : (/^(fail|error|0)$/i.test(v) ? 'bad' : '');
      return '<div class="checkrow"><div style="flex:1"><b>' + esc(t.name) + '</b></div><span class="pill ' + cls + '">' + esc(v || '-') + '</span></div>';
    }).join('') + '</div>';
  } else {
    self = '<h2 class="sec"><span class="n">b</span> Device self-test</h2>' +
      emptyState('Self-test not read', 'This firmware returns no self-test result.');
  }
  return '<h2 class="sec"><span class="n">a</span>' + ICONS.pulse + ' Connection diagnostics</h2>' +
    '<div class="panel">' + checks + '<div class="toolbar" style="margin-top:12px"><button class="btn" id="notif-toggle">' + (notifOn() ? 'Turn off outage alerts' : 'Turn on outage alerts') + '</button></div><p class="dim" style="font-size:12px;margin:4px 0 0">Notify via the browser when the internet drops or the optical signal weakens, while the tab is open.</p><div class="msg" id="notif-msg"></div></div>' +
    (hasBad
      ? '<div class="panel"><div class="state" style="text-align:left"><p class="t">Need a technician?</p><p>Include the WAN status and optical RX above when you report to your ISP. Use Report for ISP in Help > About.</p></div></div>'
      : '') + self +
    '<h2 class="sec"><span class="n">c</span> Speed test</h2><div class="panel">' +
    '<div class="toolbar"><button class="btn primary" id="speed-run">Run speed test</button><button class="btn" id="tach-probe">Check console server</button></div><div class="msg" id="tach-msg"></div>' +
    '<p class="dim" style="font-size:12px">Measurement server: Cloudflare (speed.cloudflare.com). When the console server runs, the test measures from the PC instead.</p>' +
    '<div class="gauge"><svg viewBox="0 0 200 120" width="220" height="132" aria-hidden="true"><path d="M20 105 A80 80 0 0 1 180 105" fill="none" stroke="var(--line)" stroke-width="12" stroke-linecap="round"/><path id="gauge-arc" d="M20 105 A80 80 0 0 1 180 105" fill="none" stroke="var(--acc)" stroke-width="12" stroke-linecap="round" stroke-dasharray="251.2" stroke-dashoffset="251.2"/></svg><div class="gauge-num"><span id="gauge-val">0.0</span><small>Mbps</small></div></div>' +
    '<div class="msg" id="speed-live"></div><div id="speed-res">' + speedResHtml() + '</div><div id="speed-hist">' + histHtml() + '</div></div>' +
    '<h2 class="sec"><span class="n">d</span> Diagnostic log</h2><div class="panel">' +
    '<div class="toolbar"><button class="btn" id="debug-view">Load log</button><button class="btn" id="log-analyze">Analyze</button><button class="btn" id="debug-dl">Download debug log</button>' +
    '<input class="search" id="dbg-q" type="text" placeholder="Filter keyword" aria-label="Filter log"></div>' +
    '<div class="toolbar">' + ['Error', 'Down', 'PPP', 'DHCP', 'PLOAM'].map(function (k) { return '<button class="chip" data-dbgf="' + k + '">' + k + '</button>'; }).join('') + '</div><div class="msg" id="debug-msg"></div>' +
    '<pre id="dbg-pre" class="mono" style="display:none;white-space:pre-wrap;max-height:320px;overflow:auto;background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:10px 12px"></pre><div id="log-analysis"></div>' +
    '<p class="dim" style="font-size:13px">User and firewall logs are in the Lab endpoint scan.</p></div>' +
    '<h2 class="sec"><span class="n">e</span> Stock One-Click</h2>' +
    '<div class="panel"><div class="state"><p class="t">Stock One-Click Diagnosis</p>' +
    '<p>The stock diagnostics button (it interrupts traffic while running) is only in the stock UI.</p>' +
    stockLink('index.asp', 'Open stock One-Click Diagnosis') + '</div></div>';
}
function tabAdvanced() {
  var macRows = S.mac.list.map(function (e) {
    return '<tr><td data-h="MAC" class="mono">' + esc(e.mac) + '</td>' +
      '<td data-h="Name">' + esc(e.alias || '-') + '</td>' +
      '<td data-h="Action"><button class="btn small" data-unmac="' + esc(e.domain) + '">Delete</button></td></tr>';
  }).join('');
  var macMode = S.mac.whitelist
    ? '<div class="warnbox">Whitelist mode: only listed MACs may connect. Delete an entry and that device loses access.</div>'
    : '<p class="dim" style="font-size:13px;margin:0 0 8px">Blacklist mode: listed MACs are blocked. Deleting an entry unblocks it.</p>';
  var macHtml = '<h2 class="sec"><span class="n">a</span>' + ICONS.lock + ' MAC filter (' + S.mac.list.length + ')</h2>' +
    '<div class="panel">' + macMode +
    (macRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>MAC</th><th>Name</th><th>Action</th></tr></thead><tbody>' + macRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Empty list</p><p>No MAC filter entries.</p></div>') +
    '<div class="msg" id="mac-msg"></div></div>';
  var dhcpRows = S.dhcpStatic.map(function (e) {
    return '<tr><td data-h="IP" class="mono">' + esc(e.ip) + '</td>' +
      '<td data-h="MAC" class="mono">' + esc(e.mac) + '</td>' +
      '<td data-h="Active"><span class="pill ' + (e.enabled ? 'on' : 'off') + '">' + (e.enabled ? 'Yes' : 'No') + '</span></td>' +
      '<td data-h="Action"><button class="btn small danger" data-undhcp="' + esc(e.domain) + '">Delete</button></td></tr>';
  }).join('');
  var leaseRows = S.dhcpLeases.map(function (e) {
    return '<tr><td data-h="Name">' + esc(e.host || '-') + '</td>' +
      '<td data-h="IP" class="mono">' + esc(e.ip) + '</td>' +
      '<td data-h="MAC" class="mono">' + esc(e.mac) + '</td>' +
      '<td data-h="Lease">' + fmtLease(e.lease) + (e.type ? ' <span class="pill ' + (e.type === 'wifi' ? 'on' : '') + '">' + (e.type === 'wifi' ? 'WiFi' : 'Wired') + '</span>' : '') + '</td></tr>';
  }).join('');
  var dhcpHtml = '<h2 class="sec"><span class="n">b</span> Static DHCP (' + S.dhcpStatic.length + ')</h2>' +
    '<div class="panel">' +
    (dhcpRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>IP</th><th>MAC</th><th>Active</th><th>Action</th></tr></thead><tbody>' + dhcpRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No reservations yet</p><p>Add one so the device always gets the same IP.</p></div>') +
    '<div class="formline"><div class="field"><label for="dhcp-mac">MAC (AA:BB:CC:DD:EE:FF)</label><input type="text" id="dhcp-mac" placeholder="AA:BB:CC:DD:EE:FF"></div>' +
    '<div class="field"><label for="dhcp-ip">IP (192.168.100.x)</label><input type="text" id="dhcp-ip" placeholder="192.168.100.50"></div>' +
    '<button class="btn primary" id="dhcp-add">Add</button></div><div class="msg" id="dhcp-msg"></div></div>' +
    '<h2 class="sec"><span class="n">c</span> Active leases (' + S.dhcpLeases.length + ')</h2>' +
    '<div class="panel">' + (leaseRows
      ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Name</th><th>IP</th><th>MAC</th><th>Lease</th></tr></thead><tbody>' + leaseRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not read</p><p>The router did not return the lease list.</p></div>') + '</div>';
  var dmzCur = S.dmz.length ? S.dmz[0] : null;
  var dmzHtml = '<h2 class="sec"><span class="n">d</span> DMZ</h2><div class="panel">' +
    kvHtml([['Status', dmzCur ? (dmzCur.enabled ? 'On' : 'Off') : '-'], ['Host', dmzCur ? (dmzCur.ip || '-') : '-']]) +
    '<div class="warnbox">DMZ opens every port to one host. For special needs only.</div>' +
    '<div class="formline"><div class="field"><label for="dmz-ip">DMZ host IP</label><input type="text" id="dmz-ip" value="' + esc(dmzCur ? dmzCur.ip : '') + '" placeholder="192.168.100.10"></div>' +
    '<button class="btn primary" id="dmz-set">Save DMZ</button>' +
    (dmzCur && dmzCur.enabled ? '<button class="btn danger" id="dmz-off">Turn off DMZ</button>' : '') +
    '</div><div class="msg" id="dmz-msg"></div></div>';
  var infoRows = [];
  if (S.ont) { infoRows.push(['Mode PON', S.ont.pon || '-']); infoRows.push(['OLT registration', S.ont.reg || '-']); }
  if (S.dhcpSrv) { infoRows.push(['DNS 1', S.dhcpSrv.dns1 || '-']); infoRows.push(['DNS 2', S.dhcpSrv.dns2 || '-']); }
  if (S.firewall) infoRows.push(['Firewall level', S.firewall]);
  if (S.alg.length) infoRows.push(['Active ALG', S.alg.filter(function (a) { return a.on; }).map(function (a) { return a.name; }).join(', ') || '-']);
  if (S.tr069) { infoRows.push(['TR-069', S.tr069.enabled === '1' ? 'On' : 'Off']); infoRows.push(['ACS', S.tr069.url || '-']); }
  var infoHtml = '<h2 class="sec"><span class="n">e</span> Advanced info</h2><div class="panel">' +
    (infoRows.length ? kvHtml(infoRows) : '<div class="state"><p class="t">Not read</p><p>The advanced-info page was not returned.</p></div>') + '</div>';
  var fastHtml = '<h2 class="sec"><span class="n">f</span> Fast Setting</h2><div class="panel"><div class="state">' +
    '<p class="t">Service provisioning wizard</p><p>Choosing OLT/EMS/ACS/ONT-page mode changes how services are provisioned. Run it only if you know which mode you need.</p>' +
    stockLink(GUIDE_PAGE, 'Open stock wizard') + '</div></div>';
  return macHtml + dhcpHtml + dmzHtml + infoHtml + fastHtml;
}
function wanCard(w) {
  var rows = [
    ['Name', w.name || '-'], ['Service', w.service], ['Status', w.status],
    ['Link', w.link || '-'], ['Type', w.connType + (w.addrType ? ' / ' + w.addrType : '')],
    ['IP', w.ip || '-'], ['Mask', w.mask || '-'], ['Gateway', w.gateway || '-'],
    ['DNS', w.dns.length ? w.dns.join(', ') : '-'], ['VLAN', w.vlan || '-'],
    ['MTU', w.mtu || '-'], ['Uptime', fmtUptime(w.uptime)],
    ['Drop reason', w.reason && w.reason !== 'ERROR_NONE' ? w.reason : '-']
  ];
  if (w.type === 'PPPoE') {
    rows.splice(12, 0, ['BRAS/AC', w.ac || '-']);
    rows.push(['User PPPoE', w.pppoe || '-']);
  }
  var cls = w.status === 'Connected' ? 'on' : (/disconnect/i.test(w.status) ? 'bad' : 'warn');
  return '<div class="panel"><h3 style="margin:0 0 2px;font-size:16px">' + esc(w.name || w.service) +
    ' <span class="pill ' + cls + '">' + esc(w.status) + '</span></h3>' +
    '<div class="band mono dim">' + esc(w.type) + ' · ' + esc(w.service) + '</div>' + kvHtml(rows) + '</div>';
}
function tabNetwork() {
  var out = '';
  var d = S.dhcpSrvFull;
  var orig = loadJSON(DNS_ORIG_KEY, null);
  var profiles = loadJSON(PROFILES_KEY, []);
  out += '<h2 class="sec"><span class="n">a</span> DNS and Adblock</h2><div class="panel">' +
    kvHtml([['DNS 1', d ? (d.dns1 || '-') : '-'], ['DNS 2', d ? (d.dns2 || '-') : '-'],
      ['ISP default', orig ? orig[0] + (orig[1] ? ', ' + orig[1] : '') : 'recording…']]) +
    '<div class="toolbar" role="group" aria-label="Preset DNS">' +
    DNS_PRESETS.map(function (p, i) {
      return '<button class="chip" data-dnspreset="' + i + '">' + esc(p[0]) + '</button>';
    }).join('') + '</div>' +
    '<div class="formline"><div class="field"><label for="dns1">Custom DNS 1</label><input type="text" id="dns1" value="' + esc(d ? d.dns1 : '') + '" placeholder="94.140.14.14"></div>' +
    '<div class="field"><label for="dns2">Custom DNS 2</label><input type="text" id="dns2" value="' + esc(d ? d.dns2 : '') + '" placeholder="94.140.15.15"></div>' +
    '<button class="btn primary" id="dns-custom">Use custom</button>' +
    '<button class="btn" id="dns-restore">Restore ISP default</button></div>' +
    '<p class="dim" style="font-size:13px">One click applies instantly. Devices need to renew DHCP (toggle WiFi). The ISP default is recorded automatically on first open.</p>' +
    '<div class="msg" id="dns-msg"></div></div>';
  out += '<h2 class="sec"><span class="n">b</span> DHCP server</h2><div class="panel">' +
    '<div class="warnbox">A wrong gateway or range makes clients lose their IP. Note the old values before saving.</div>' +
    '<div class="formline"><label class="check"><input type="checkbox" id="dhcp-enable"' + (d && d.enabled === '1' ? ' checked' : '') + '> DHCP on</label></div>' +
    '<div class="formline"><div class="field"><label for="dhcp-gw">Gateway (LAN IP)</label><input type="text" id="dhcp-gw" value="' + esc(d ? d.gw : '') + '"></div>' +
    '<div class="field"><label for="dhcp-mask">Subnet mask</label><input type="text" id="dhcp-mask" value="' + esc(d ? d.mask : '') + '"></div></div>' +
    '<div class="formline"><div class="field"><label for="dhcp-start">Start IP</label><input type="text" id="dhcp-start" value="' + esc(d ? d.start : '') + '"></div>' +
    '<div class="field"><label for="dhcp-end">End IP</label><input type="text" id="dhcp-end" value="' + esc(d ? d.end : '') + '"></div>' +
    '<div class="field"><label for="dhcp-lease">Lease (seconds)</label><input type="text" id="dhcp-lease" value="' + esc(d ? d.lease : '') + '"></div>' +
    '<button class="btn primary" id="dhcp-srv-save">Save DHCP</button></div><div class="msg" id="dhcpsrv-msg"></div></div>';
  var hostRows = S.dnsHosts.map(function (e) {
    return '<tr><td data-h="Domain" class="mono">' + esc(e.name) + '</td>' +
      '<td data-h="IP" class="mono">' + esc(e.ip) + '</td>' +
      '<td data-h="Action"><button class="btn small danger" data-undnshost="' + esc(e.domain) + '">Delete</button></td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">c</span> Static DNS (' + S.dnsHosts.length + '/20)</h2><div class="panel">' +
    (hostRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Domain</th><th>IP</th><th>Action</th></tr></thead><tbody>' + hostRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No entries yet</p><p>Add a domain-to-local-IP mapping.</p></div>') +
    '<div class="formline"><div class="field"><label for="host-name">Domain</label><input type="text" id="host-name" placeholder="server.lan"></div>' +
    '<div class="field"><label for="host-ip">IP</label><input type="text" id="host-ip" placeholder="192.168.100.50"></div>' +
    '<button class="btn primary" id="host-add">Add</button></div><div class="msg" id="host-msg"></div></div>';
  var pmRows = S.portmaps.map(function (e) {
    var ports = e.ports.length ? e.ports.map(function (p) { return p.proto + ' ' + p.exPort + '→' + p.inPort; }).join(', ') : '-';
    return '<tr><td data-h="Name">' + esc(e.desc || '-') + '</td>' +
      '<td data-h="Client" class="mono">' + esc(e.client) + '</td>' +
      '<td data-h="Port" class="mono">' + esc(ports) + '</td>' +
      '<td data-h="Active"><span class="pill ' + (e.enabled ? 'on' : 'off') + '">' + (e.enabled ? 'Yes' : 'No') + '</span></td>' +
      '<td data-h="Action"><button class="btn small danger" data-undpmap="' + esc(e.domain) + '">Delete</button></td></tr>';
  }).join('');
  var w = inet() || S.wan[0];
  out += '<h2 class="sec"><span class="n">d</span> Port mapping (' + S.portmaps.length + ')</h2><div class="panel">' +
    '<div class="warnbox">An open port is reachable from the internet. Do not forward router service ports.</div>' +
    (pmRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Name</th><th>Client</th><th>Port</th><th>Active</th><th>Action</th></tr></thead><tbody>' + pmRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No rules yet</p><p>Add one to expose a local service.</p></div>') +
    '<div class="formline"><div class="field"><label for="pm-desc">Name</label><input type="text" id="pm-desc" placeholder="server-game"></div>' +
    '<div class="field"><label for="pm-client">Client (LAN IP)</label><input type="text" id="pm-client" placeholder="192.168.100.50"></div></div>' +
    '<div class="formline"><div class="field"><label for="pm-proto">Protocol</label><select id="pm-proto" class="sel"><option>TCP</option><option>UDP</option></select></div>' +
    '<div class="field"><label for="pm-inport">Internal port</label><input type="text" id="pm-inport" placeholder="80"></div>' +
    '<div class="field"><label for="pm-export">External port</label><input type="text" id="pm-export" placeholder="8080"></div>' +
    '<button class="btn primary" id="pm-add">Add</button></div>' +
    '<p class="dim" style="font-size:13px">WAN: ' + esc(w ? (w.name || w.service) : '-') + '</p><div class="msg" id="pm-msg"></div></div>';
  var fw = S.firewallFull;
  out += '<h2 class="sec"><span class="n">e</span> Firewall</h2><div class="panel">' +
    kvHtml([['Status', fw ? (fw.enabled ? 'On' : 'Off') : '-'], ['Level', fw ? (fw.level || '-') : '-']]) +
    '<div class="formline"><div class="field"><label for="fw-level">Level</label><select id="fw-level" class="sel">' +
    ((fw && fw.level && ['High', 'Medium', 'Low'].indexOf(fw.level) < 0) ? '<option selected>' + esc(fw.level) + ' (current)</option>' : '') +
    ['High', 'Medium', 'Low'].map(function (l) { return '<option' + (fw && fw.level === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select></div>' +
    '<button class="btn primary" id="fw-set"' + ((fw && !fw.tr181) ? ' disabled title="Custom variant only via the stock UI"' : '') + '>Save level</button></div><div class="msg" id="fw-msg"></div></div>';
  var advHtml = ['2G', '5G'].map(function (band) {
    var a = S.wlanAdv[band];
    if (!a) return '';
    return '<div class="panel"><h3 style="margin:0 0 2px;font-size:16px">' + band + ' advanced</h3>' +
      '<div class="formline"><label class="check"><input type="checkbox" id="wa-' + band + '-autoch"' + (a.autoch ? ' checked' : '') + '> Auto channel</label>' +
      '<div class="field"><label for="wa-' + band + '-channel">Channel</label><input type="text" id="wa-' + band + '-channel" value="' + esc(a.channel) + '"></div></div>' +
      '<div class="formline"><div class="field"><label for="wa-' + band + '-ht20">Bandwidth</label><select id="wa-' + band + '-ht20" class="sel">' +
      [['0', '20 MHz'], ['1', '40 MHz'], ['2', 'Auto 20/40'], ['3', 'Auto 20/40/80'], ['6', '80 MHz']].map(function (o) { return '<option value="' + o[0] + '"' + (a.ht20 === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="wa-' + band + '-power">Tx power</label><select id="wa-' + band + '-power" class="sel">' +
      ['100', '80', '60', '40', '20'].map(function (o) { return '<option' + (a.power === o ? ' selected' : '') + '>' + o + ' %</option>'; }).join('') + '</select></div></div>' +
      '<div class="formline"><div class="field"><label for="wa-' + band + '-std">Standard</label><input type="text" id="wa-' + band + '-std" value="' + esc(a.standard) + '" disabled title="Radio default"></div>' +
      '<div class="field"><label for="wa-' + band + '-regdom">Country</label><input type="text" id="wa-' + band + '-regdom" value="' + esc(a.regdom) + '"></div>' +
      '<button class="btn primary" data-wa-save="' + band + '">Save ' + band + '</button></div><div class="msg" id="wa-msg-' + band + '"></div></div>';
  }).join('');
  out += '<h2 class="sec"><span class="n">f</span> WLAN advanced</h2>' +
    (advHtml ? '<div class="wifi-grid">' + advHtml + '</div>' : emptyState('Advanced data not read', 'The WLAN advanced page was not returned.'));
  var pc = S.parental;
  var pcRows = pc.rules.map(function (e) {
    var t = pc.templates.filter(function (x) { return x.id === e.tpl || x.domain === e.tpl; })[0];
    return '<tr><td data-h="MAC" class="mono">' + esc(e.mac) + '</td>' +
      '<td data-h="Name">' + esc(e.desc || '-') + '</td>' +
      '<td data-h="Template">' + esc(t ? t.name : e.tpl) + '</td>' +
      '<td data-h="Action"><button class="btn small danger" data-unparental="' + esc(e.domain) + '">Delete</button></td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">g</span> Parental control (' + pc.rules.length + ')</h2><div class="panel">' +
    (pcRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>MAC</th><th>Name</th><th>Template</th><th>Action</th></tr></thead><tbody>' + pcRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No rules yet</p><p>Add a per-device limit.</p></div>') +
    (pc.templates.length ? '<div class="formline"><div class="field"><label for="parental-mac">MAC</label><input type="text" id="parental-mac" placeholder="AA:BB:CC:DD:EE:FF"></div>' +
      '<div class="field"><label for="parental-desc">Name</label><input type="text" id="parental-desc" placeholder="child-phone"></div>' +
      '<div class="field"><label for="parental-tpl">Template</label><select id="parental-tpl" class="sel">' +
      pc.templates.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.name || t.id) + '</option>'; }).join('') + '</select></div>' +
      '<button class="btn primary" id="parental-add">Add</button></div>'
      : '<div class="warnbox">No schedule template. Create one in the stock UI first, then rules can be added here.</div>') +
    '<div class="msg" id="parental-msg"></div></div>';
  var ddnsRows = S.ddns.map(function (e) {
    return '<tr><td data-h="Domain" class="mono">' + esc(e.name) + '</td>' +
      '<td data-h="Provider">' + esc(e.provider) + '</td>' +
      '<td data-h="User">' + esc(e.user || '-') + '</td>' +
      '<td data-h="Status">' + esc(e.status || '-') + '</td>' +
      '<td data-h="Action"><button class="btn small danger" data-unddns="' + esc(e.domain) + '">Delete</button></td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">h</span> DDNS (' + S.ddns.length + ')</h2><div class="panel">' +
    (ddnsRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Domain</th><th>Provider</th><th>User</th><th>Status</th><th>Action</th></tr></thead><tbody>' + ddnsRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No DDNS yet</p><p>Add one so a dynamic address stays reachable.</p></div>') +
    '<div class="formline"><div class="field"><label for="ddns-provider">Provider</label><select id="ddns-provider" class="sel">' +
    DDNS_PROVIDERS.map(function (p) { return '<option>' + p + '</option>'; }).join('') + '</select></div>' +
    '<div class="field"><label for="ddns-domain">Domain</label><input type="text" id="ddns-domain" placeholder="home.no-ip.org"></div></div>' +
    '<div class="formline"><div class="field"><label for="ddns-user">Username</label><input type="text" id="ddns-user"></div>' +
    '<div class="field"><label for="ddns-pass">Password</label>' +
    '<div class="pw-wrap"><input type="password" id="ddns-pass" autocomplete="off">' +
    '<button class="btn" data-eyetarget="ddns-pass" title="Show password" aria-label="Show password">' + ICONS.eye + '</button></div></div></div>' +
    '<div class="formline"><div class="field"><label for="ddns-host">Host</label><input type="text" id="ddns-host" placeholder="dynupdate.no-ip.com"></div>' +
    '<div class="field"><label for="ddns-wan">WAN</label><select id="ddns-wan" class="sel">' +
    S.wan.filter(function (w) { return w.domain; }).map(function (w) { return '<option value="' + esc(w.domain) + '">' + esc(w.name || w.service) + '</option>'; }).join('') + '</select></div>' +
    '<button class="btn primary" id="ddns-add">Add</button></div><div class="msg" id="ddns-msg"></div></div>';
  var up = S.upnp;
  out += '<h2 class="sec"><span class="n">i</span> UPnP</h2><div class="panel">' +
    kvHtml([['Status', up ? ((up.main || up.slv) ? 'On' : 'Off') : '-'], ['Active mappings', up ? String(up.maps) : '-']]) +
    '<div class="toolbar"><button class="btn" id="upnp-toggle">' + (up && (up.main || up.slv) ? 'Turn off UPnP' : 'Turn on UPnP') + '</button></div><div class="msg" id="upnp-msg"></div></div>';
  var oa = S.ontAuth;
  out += '<h2 class="sec"><span class="n">j</span> ONT auth (read-only)</h2><div class="panel">' +
    (oa ? kvHtml([['Mode', oa.mode === '1' ? 'HW key' : (oa.mode === '0' ? 'LOID' : oa.mode)], ['LOID', oa.loid ? oa.loid.slice(0, 2) + '•••' : '-']]) +
      '<p class="dim" style="font-size:13px">A wrong value kills the internet entirely. This value is read-only here.</p><div class="toolbar"><button class="btn small" id="loid-eye" aria-pressed="false">Show LOID</button></div><div class="msg" id="loid-msg"></div>'
      : '<div class="state"><p class="t">Not read</p><p>The auth page was not returned.</p></div>') + '</div>';
  var profRows = profiles.map(function (p, i) {
    var dt = new Date(p.at);
    return '<tr><td data-h="Name">' + esc(p.name) + '</td>' +
      '<td data-h="Date" class="mono">' + dt.getFullYear() + '-' + (dt.getMonth() + 1) + '-' + dt.getDate() + '</td>' +
      '<td data-h="Action"><button class="btn small primary" data-prof-apply="' + i + '">Apply</button> <button class="btn small danger" data-prof-del="' + i + '">Delete</button></td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">k</span> Backup profiles</h2><div class="panel">' +
    '<p class="dim" style="font-size:13px;margin:0 0 8px">Profiles include DNS, DHCP, firewall, UPnP, WLAN advanced.</p>' +
    (profRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Name</th><th>Date</th><th>Action</th></tr></thead><tbody>' + profRows + '</tbody></table></div>' : '') +
    '<div class="formline"><div class="field"><label for="profile-name">Profile name</label><input type="text" id="profile-name" placeholder="before-tinkering"></div>' +
    '<button class="btn primary" id="prof-save">Save current state</button>' +
    '<button class="btn" id="prof-export">Export</button>' +
    '<label class="btn" for="prof-file">Import</label><input type="file" id="prof-file" accept="application/json" style="display:none"></div>' +
    '<div class="msg" id="prof-msg"></div></div>';
  var ac = S.acl;
  out += '<h2 class="sec"><span class="n">l</span> Device access</h2><div class="panel">' +
    (ac ? kvHtml([['Telnet LAN', ac.telnetLan ? 'On' : 'Off'], ['HTTP WiFi', ac.httpWifi ? 'On' : 'Off'], ['Telnet WiFi', ac.telnetWifi ? 'On' : 'Off']]) +
      '<div class="toolbar"><button class="btn" id="acl-lan">' + (ac.telnetLan ? 'Turn off Telnet LAN' : 'Turn on Telnet LAN') + '</button>' +
      '<button class="btn" id="acl-wifi">' + (ac.telnetWifi ? 'Turn off Telnet WiFi' : 'Turn on Telnet WiFi') + '</button></div><div class="msg" id="acl-msg"></div>' +
      '<p class="dim" style="font-size:12px">HTTP WiFi is read-only (turning it off locks phones out of the router).</p>'
      : '<div class="state"><p class="t">Not read</p><p>The access page was not returned (needs Support?).</p></div>') + '</div>';
  return out;
}
function tabSystem() {
  var out = '';
  out += '<h2 class="sec"><span class="n">1</span> Devices</h2>';
  out += S.sys ? '<div class="panel">' + kvHtml([
    ['Model', S.sys.model || S.model], ['Serial', S.sys.serial || '-'],
    ['Firmware', S.sys.fw || '-'], ['Hardware', S.sys.hw || '-'],
    ['Uptime', fmtUptime(S.sys.uptime)],
    ['CPU', S.sys.cpu == null ? '-' : S.sys.cpu + ' %'],
    ['Memory', S.sys.mem == null ? '-' : S.sys.mem + ' %']
  ]) + cpuMemHtml() + '</div>' : emptyState('Device data not read', 'The info page was not returned.');
  out += '<h2 class="sec"><span class="n">2</span> WAN (' + S.wan.length + ' connections)</h2>';
  out += S.wan.length ? S.wan.map(wanCard).join('') : emptyState('WAN data not read', 'The connection list was not returned.');
  var o = S.optic;
  out += '<h2 class="sec"><span class="n">3</span> Optics</h2>';
  out += o ? '<div class="panel">' + kvHtml([
    ['Status', (o.status || '-') + (o.los !== '' ? ' (LOS ' + o.los + ')' : '')],
    ['RX', o.rx !== '' ? o.rx + ' dBm' : '-'],
    ['TX', o.tx !== '' ? o.tx + ' dBm' : '-'],
    ['Bias', o.bias !== '' ? o.bias + ' mA' : '-'],
    ['Temp', o.temp !== '' ? o.temp + ' C' : '-'],
    ['Volt', o.volt !== '' ? o.volt + ' mV' : '-'],
    ['Vendor', o.vendor || '-'], ['Module serial', o.serial || '-'],
    ['Wavelength', (o.txwl || '-') + ' / ' + (o.rxwl || '-') + ' nm'],
    ['Distance', o.range !== '' ? o.range + ' km' : '-'],
    ['Link', o.linkTime || '-'],
    ['PON TX/RX packets', (o.ponTx == null ? '-' : o.ponTx) + ' / ' + (o.ponRx == null ? '-' : o.ponRx)]
  ]) + opticTrendHtml() + '<p class="dim" style="font-size:13px">Custom alarm thresholds can only be changed in the stock UI.</p>' +
    stockLink(OPTIC_PAGE, 'Open stock optics page') + '</div>'
    : emptyState('Optics data not read', 'The optics page was not returned.');
  out += '<h2 class="sec"><span class="n">4</span> Service provisioning</h2>';
  out += S.prov ? '<div class="panel">' + S.prov.map(function (c) {
    return '<div class="checkrow"><span class="dot ' + c[0] + '"></span><div><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span></div></div>';
  }).join('') + '</div>' : (S.ontReg ? '<div class="panel">' + kvHtml([['ONU-ID', S.ontReg.id || '-'], ['Status', S.ontReg.status + (S.ontReg.status === 'O5' ? ' (registered)' : '')], ['PON', S.ontReg.pon || '-'], ['Match OLT', S.ontReg.match || '-']]) + '</div>' : emptyState('Provisioning data not read', 'Registration status was not returned.'));
  var hasReg = S.voip.some(function (v) { return v.regtime; });
  var voipRows = S.voip.map(function (v) {
    var errId = VOIP_ERR_ID[v.regerr] != null ? VOIP_ERR_ID[v.regerr] : v.regerr;
    return '<tr><td data-h="No" class="mono">' + esc(v.no) + '</td>' +
      '<td data-h="URI" class="mono">' + esc(v.uri || '--') + '</td>' +
      '<td data-h="User">' + esc(v.user || '--') + '</td>' +
      '<td data-h="POTS" class="mono">' + esc(v.pots) + '</td>' +
      '<td data-h="Status"><span class="pill ' + (v.status === 'Up' ? 'on' : (/^Disabled?$/.test(v.status) ? 'off' : 'warn')) + '">' + esc(v.status || '-') + '</span></td>' +
      '<td data-h="Call">' + esc(v.call || '-') + '</td>' +
      '<td data-h="Error">' + esc(errId || '-') + '</td>' +
      (hasReg ? '<td data-h="RegTime" class="mono">' + esc(v.regtime || '-') + '</td>' : '') + '</tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">5</span>' + ICONS.phone + ' VoIP (' + S.voip.length + ' line' + (S.voip.length === 1 ? '' : 's') + ')</h2><div class="panel">' +
    '<div class="toolbar"><button class="btn danger" id="voip-restart">Restart VoIP</button></div><div class="msg" id="voip-msg"></div>' +
    (voipRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>No</th><th>URI</th><th>User</th><th>POTS</th><th>Status</th><th>Call</th><th>Error</th>' + (hasReg ? '<th>RegTime</th>' : '') + '</tr></thead><tbody>' + voipRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not read</p><p>The router did not return VoIP data.</p></div>') + '</div>';
  var ethRows = S.eth.map(function (p) {
    return '<tr><td data-h="Port" class="mono">LAN' + esc(p.port) + '</td>' +
      '<td data-h="Mode">' + esc(p.mode ? p.mode + '-duplex' : '-') + '</td>' +
      '<td data-h="Link"><span class="pill ' + (p.link === 'Up' ? 'on' : '') + '">' + esc(p.link || '-') + '</span></td>' +
      '<td data-h="Speed" class="mono">' + esc(p.speed ? p.speed + (/\d$/.test(p.speed) ? ' Mbit/s' : '') : '-') + '</td>' +
      '<td data-h="RX" class="mono">' + esc(fmtBytes(p.rxB)) + ' / ' + p.rxP + ' pkt</td>' +
      '<td data-h="TX" class="mono">' + esc(fmtBytes(p.txB)) + ' / ' + p.txP + ' pkt</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">6</span> Ethernet ports</h2><div class="panel">' +
    (ethRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Port</th><th>Mode</th><th>Link</th><th>Speed</th><th>RX</th><th>TX</th></tr></thead><tbody>' + ethRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not read</p><p>Port data was not returned.</p></div>') + '</div>';
  var hn = S.homenet;
  var hnHas = hn && (hn.aps.length || hn.ssids.length || hn.plc.length);
  var apRows = hn ? hn.aps.map(function (a) {
    return '<tr><td data-h="Type">' + esc(a.type || '-') + '</td>' +
      '<td data-h="SN" class="mono">' + esc(a.sn || '-') + '</td>' +
      '<td data-h="FW" class="mono">' + esc(a.sw || '-') + '</td>' +
      '<td data-h="Uptime">' + esc(a.uptime || '-') + '</td>' +
      '<td data-h="Channel" class="mono">' + esc(a.channel || '-') + '</td>' +
      '<td data-h="Online"><span class="pill ' + (a.online === '1' ? 'on' : '') + '">' + esc(a.online === '1' ? 'Yes' : '-') + '</span></td></tr>';
  }).join('') : '';
  var topoRows = S.topo.map(function (t) {
    return '<tr><td data-h="Type">' + esc(t.type || '-') + '</td>' +
      '<td data-h="MAC" class="mono">' + esc(t.mac || '-') + '</td>' +
      '<td data-h="Level" class="mono">' + esc(t.level || '-') + '</td>' +
      '<td data-h="Speed" class="mono">' + esc(t.speed || '-') + '</td>' +
      '<td data-h="TX" class="mono">' + esc(t.tx || '-') + '</td>' +
      '<td data-h="RX" class="mono">' + esc(t.rx || '-') + '</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">7</span> HomeNet</h2><div class="panel">' +
    kvHtml([['Repeater mode', S.repeater ? (S.repeater.on ? 'On' + (S.repeater.ssid ? ' (' + S.repeater.ssid + ')' : '') : 'Off') : 'not read']]) +
    '<div class="toolbar"><button class="btn" id="topo-q">Load topology</button></div><div class="msg" id="topo-msg"></div>' +
    (hnHas ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Type</th><th>SN</th><th>FW</th><th>Uptime</th><th>Channel</th><th>Online</th></tr></thead><tbody>' + apRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No external AP</p><p>Only the main ONT on this network.</p></div>') +
    (topoRows ? '<h3 style="font-size:14px;margin:14px 0 6px">Topology</h3><div style="overflow-x:auto"><table class="grid"><thead><tr><th>Type</th><th>MAC</th><th>Level</th><th>Speed</th><th>TX</th><th>RX</th></tr></thead><tbody>' + topoRows + '</tbody></table></div>' : '') + '</div>';
  var t = S.sntp;
  out += '<h2 class="sec"><span class="n">8</span> Time (SNTP)</h2>';
  out += t ? '<div class="panel">' + kvHtml([
    ['Auto sync', t.enabled ? 'On' : 'Off'],
    ['NTP 1', t.ntp1 || '-'], ['NTP 2', t.ntp2 || '-'], ['NTP 3', t.ntp3 || '-'], ['NTP 4', t.ntp4 || '-'],
    ['Time zone', t.tz || '-'], ['Sync interval', t.interval ? t.interval + ' seconds' : '-'],
    ['WAN SNTP', t.wan || '-'], ['DST', t.dst ? 'On' : 'Off']
  ]) +
    '<div class="warnbox">A wrong clock corrupts log timestamps and DHCP. Time zone and DST only via the stock UI.</div>' +
    '<div class="formline"><label class="check"><input type="checkbox" id="sntp-enable"' + (t.enabled ? ' checked' : '') + '> Auto sync</label></div>' +
    ntpFieldHtml(1, t.ntp1) + ntpFieldHtml(2, t.ntp2) +
    '<div class="formline"><div class="field"><label for="sntp-ntp3">NTP 3</label><input type="text" id="sntp-ntp3" value="' + esc(t.ntp3) + '"></div>' +
    '<div class="field"><label for="sntp-ntp4">NTP 4</label><input type="text" id="sntp-ntp4" value="' + esc(t.ntp4) + '"></div></div>' +
    '<div class="formline"><div class="field"><label for="sntp-wan">WAN SNTP</label><input type="text" id="sntp-wan" value="' + esc(t.wan) + '"></div>' +
    '<button class="btn primary" id="sntp-save">Save SNTP</button></div><div class="msg" id="sntp-msg"></div></div>'
    : emptyState('SNTP data not read', 'The router did not return the time page.');
  var arpRows = S.arp.map(function (e) {
    return '<tr><td data-h="Status"><span class="pill ' + (e.enabled ? 'on' : 'off') + '">' + (e.enabled ? 'On' : 'Off') + '</span></td>' +
      '<td data-h="WAN" class="mono">' + esc(e.wan || '-') + '</td>' +
      '<td data-h="Interval" class="mono">' + esc(e.interval ? e.interval + ' s' : '-') + '</td>' +
      '<td data-h="Repeat" class="mono">' + esc(e.repeat || '-') + '</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">9</span> ARP ping (' + S.arp.length + ')</h2><div class="panel">' +
    (arpRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Status</th><th>WAN</th><th>Interval</th><th>Repeat</th></tr></thead><tbody>' + arpRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">No entries yet</p><p>Run it once from the stock UI, then reload.</p></div>') +
    '<div class="formline"><label class="check"><input type="checkbox" id="arp-enable" checked> Active</label>' +
    '<div class="field"><label for="arp-wan">WAN</label><select id="arp-wan" class="sel">' +
    S.wan.filter(function (w) { return w.domain; }).map(function (w) { return '<option value="' + esc(w.domain) + '">' + esc(w.name || w.service) + '</option>'; }).join('') + '</select></div>' +
    '<div class="field"><label for="arp-interval">Interval (s)</label><input type="text" id="arp-interval" value="60"></div>' +
    '<div class="field"><label for="arp-repeat">Repeat</label><input type="text" id="arp-repeat" value="3"></div>' +
    '<button class="btn primary" id="arp-run">Run</button></div><div class="msg" id="arp-msg"></div>' +
    stockLink(ARPPING_PAGE, 'Open stock ARP Ping') + '</div>';
  var userRows = S.users.map(function (u) {
    return '<tr><td data-h="Name">' + esc(u.name) + '</td>' +
      '<td data-h="Flag" class="mono">' + esc(u.f1 + ', ' + u.f2) + '</td></tr>';
  }).join('');
  out += '<h2 class="sec"><span class="n">10</span> Accounts (' + S.users.length + ')</h2><div class="panel">' +
    (userRows ? '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Name</th><th>Flag</th></tr></thead><tbody>' + userRows + '</tbody></table></div>'
      : '<div class="state"><p class="t">Not read</p><p>The account list was not returned.</p></div>') +
    '<h3 style="font-size:14px;margin:16px 0 6px">Prepare account password' + (S.role ? ' ' + esc(S.role.user) : '') + '</h3>' +
    '<div class="warnbox">The console validates the new password and copies it. Direct submission is disabled on purpose: how this firmware encodes the password (possibly base64 like login) and the account node are unverified, and a wrong value can lock the router until a factory reset. Finish it in the stock UI below, the path known to be safe.</div>' +
    '<div class="formline"><div class="field"><label for="acc-old">Old password</label><div class="pw-wrap"><input type="password" id="acc-old" autocomplete="off"><button class="btn" data-eyetarget="acc-old" title="Show password" aria-label="Show password">' + ICONS.eye + '</button></div></div></div>' +
    '<div class="formline"><div class="field"><label for="acc-new">New password</label><div class="pw-wrap"><input type="password" id="acc-new" autocomplete="new-password" name="hgconsole-acc-new"><button class="btn" data-eyetarget="acc-new" title="Show password" aria-label="Show password">' + ICONS.eye + '</button></div></div>' +
    '<div class="field"><label for="acc-new2">Confirm new password</label><input type="password" id="acc-new2" autocomplete="new-password" name="hgconsole-acc-new2"></div>' +
    '<button class="btn primary" id="acc-pw-save">Validate and copy</button></div><div class="msg" id="acc-pw-msg"></div>' +
    '<p class="dim" style="font-size:12px;margin-top:10px">Or via the stock UI:</p>' +
    stockLink(USERS_PAGE, 'Open account management') + '</div>';
  var fwFound = S.fwpage ? '<p>Current version: <b class="mono">' + esc(S.sys ? S.sys.fw : '-') + '</b>. Upgrade page detected: <span class="mono">' + esc(S.fwpage.path) + '</span>' + (S.fwpage.title ? ' (' + esc(S.fwpage.title) + ')' : '') + '.</p>' : '<p>Current version: <b class="mono">' + esc(S.sys ? S.sys.fw : '-') + '</b>.</p>';
  out += '<h2 class="sec"><span class="n">fw</span> Firmware</h2><div class="panel"><div class="state" style="text-align:left">' +
    fwFound +
    '<div class="warnbox">Upgrades run in the stock UI (pick a version, Update, Restart). A .bin of the wrong model or version can brick it permanently.</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    (S.fwpage ? stockLink(S.fwpage.path, 'Open stock upgrade page') : stockLink('index.asp', 'Search in stock UI')) +
    '</div></div></div>';
  out += '<h2 class="sec"><span class="n">cfg</span> Config file</h2><div class="panel"><div class="state" style="text-align:left">' +
    '<p>Download a copy of the config as a backup. Safe: no restart needed.</p>' +
    '<div class="warnbox">The file contains plaintext WiFi/PPPoE passwords. Store it safely, do not share it.</div>' +
    '<button class="btn primary" id="cfg-dl">Download config</button><div class="msg" id="cfg-msg"></div>' +
    '<p class="dim" style="margin:12px 0 6px">Lab config (100% local in the browser, nothing is sent anywhere). Accepts plain XML or an encrypted config (type-1 or CFG container). Encrypted fields ($1/$2) are decrypted too.</p>' +
    '<div class="formline"><input type="file" id="cfg-file" accept=".xml,.cfg,.bin,text/xml,application/octet-stream" aria-label="Config file"><button class="btn" id="cfg-an">Analyze</button><button class="btn primary" id="cfg-live">Audit from router</button></div><div class="msg" id="cfg-an-msg"></div>' +
    '<div id="cfg-an-out"></div>' +
    '<div id="cfg-patchrow" style="display:none"><div class="formline"><div class="field"><label for="cfg-target">Target account</label><input id="cfg-target" type="text" autocomplete="off" spellcheck="false" value="telecomadmin" placeholder="telecomadmin / Support / Admin"></div>' +
    '<div class="field"><label for="cfg-newpass">New password for <span id="cfg-newpass-x">telecomadmin</span></label><div class="pw-wrap"><input id="cfg-newpass" type="password" autocomplete="new-password" name="hgconsole-cfg-newpass" spellcheck="false" placeholder="min 4, letters/numbers/!@#$_.+-"><button class="btn" data-eyetarget="cfg-newpass" title="Show password" aria-label="Show password">' + ICONS.eye + '</button></div></div>' +
    '<button class="btn primary" id="cfg-patch">Build and download patch</button></div><div class="msg" id="cfg-patch-msg"></div></div>' +
    '<div id="cfg-uprow" style="display:none"><div class="warnbox">Upload restarts the router. A wrong file bricks it. You must have an original config backup.</div>' +
    '<div id="cfg-crackrow" style="display:none;margin-top:10px"><p class="dim" id="cfg-crack-tgt" style="margin:0 0 4px"></p>' +
    '<p class="dim mono" id="cfg-crack-hash" style="font-size:11px;word-break:break-all;margin:0 0 6px"></p>' +
    '<label style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><input type="checkbox" id="cfg-crack-def" checked> Built-in list (' + CRACK_DEFAULTS.length + ')</label>' +
    '<textarea id="cfg-crack-words" rows="3" class="sel" style="padding:8px" placeholder="Custom passwords, one per line" aria-label="Custom passwords, one per line"></textarea>' +
    '<div class="toolbar" style="margin-top:8px"><button class="btn primary" id="cfg-crack-go">Start</button><button class="btn" id="cfg-crack-stop">Stop</button><button class="btn" id="cfg-crack-hc">Copy hashcat</button></div>' +
    '<div class="progress" style="margin-top:8px"><div class="bar" id="cfg-crack-bar" style="width:0%"></div></div>' +
    '<div class="msg" id="cfg-crack-msg"></div></div>' +
    '<label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="cfg-backup"> I have saved the original config</label>' +
    '<div class="toolbar"><button class="btn danger" id="cfg-up-patch">Upload patched file</button><button class="btn" id="cfg-up-orig">Upload original file (restore)</button></div><div class="msg" id="cfg-up-msg"></div></div>' +
    '</div></div>';
  return out;
}
function pubIpHtml() {
  var p = S.pubip;
  if (!p) return '<span id="pubip-line" class="dim">detecting IP…</span> <button type="button" class="linkbtn" id="pubip-check">Check public IP</button>';
  return '<span id="pubip-line">Public <b>' + esc(p.ip) + '</b>' + (p.org ? ' <span class="dim">' + esc(p.org) + '</span>' : '') + '</span> <button type="button" class="linkbtn" id="pubip-check">Re-check</button>';
}
async function loadPubIp() {
  if (S.pubip || S.pubipBusy) return;
  S.pubipBusy = true;
  async function get(url, ms) {
    var c = new AbortController();
    var to = setTimeout(function () { c.abort(); }, ms);
    try {
      var r = await fetch(url, { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: c.signal });
      clearTimeout(to);
      if (!r.ok) return null;
      return await r.json();
    } catch (e) { clearTimeout(to); return null; }
  }
  var j = await get('https://ipapi.co/json/', 6000);
  var info = null;
  if (j && j.ip) info = { ip: j.ip, org: [j.org, j.city].filter(Boolean).join(', ') };
  else {
    var k = await get('https://api.ipify.org?format=json', 6000);
    if (k && k.ip) info = { ip: k.ip, org: '' };
  }
  var el = document.getElementById('pubip-line');
  if (!info) { S.pubipBusy = false; if (el) el.textContent = 'Public IP check failed. Press Re-check.'; return; }
  S.pubip = info;
  S.pubipBusy = false;
  if (el) el.innerHTML = 'Public <b>' + esc(info.ip) + '</b>' + (info.org ? ' <span class="dim">' + esc(info.org) + '</span>' : '');
}
function tabHelp() {
  var ispHtml = '<h2 class="sec"><span class="n">a</span> Report to ISP</h2><div class="panel">' +
    '<p class="dim" style="margin:0 0 8px">Collect key info from the console and send it to your ISP when something breaks.</p>' +
    '<h3 style="font-size:14px;margin:14px 0 6px">Outage report template</h3>' +
    '<pre class="mono" style="white-space:pre-wrap;background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:10px 12px">' + esc(NH_REPORT) + '</pre>' +
    '<div class="toolbar"><button class="btn" id="nh-copy">Copy template</button></div><div class="msg" id="nh-msg"></div>' +
    '<p class="dim" style="font-size:12px;margin-top:10px">Attach the WAN status and optical RX from the System tab, plus the Report in Help &gt; About.</p></div>';
  var supHtml = '<h2 class="sec"><span class="n">b</span>' + ICONS.help + ' Support</h2><div class="panel"><div class="state" style="text-align:left">' +
    (S.support
      ? '<p>Support page detected: <span class="mono">' + esc(S.support.path) + '</span>' + (S.support.title ? ' (' + esc(S.support.title) + ')' : '') + '.</p>' + stockLink(S.support.path, 'Open support page')
      : '<p>Support page not found at common paths (possibly carrier-custom).</p>' + stockLink('index.asp', 'Search in stock UI')) +
    '</div></div>';
  var attrHtml = '<h2 class="sec"><span class="n">e</span> Attribution (' + ATTRIBUTIONS.length + ')</h2><div class="panel">' +
    '<p class="dim" style="font-size:13px;margin:0 0 8px">Protocols here were mapped from the open-source research below.</p>' +
    ATTRIBUTIONS.map(function (a) {
      return '<div class="attr"><a href="' + esc(a[1]) + '" target="_blank" rel="noopener">' + esc(a[0]) + '</a><span>' + esc(a[2]) + '</span></div>';
    }).join('') + '</div>';
  var aboutHtml = '<h2 class="sec"><span class="n">f</span> About</h2><div class="panel">' +
    kvHtml([['Console', 'v' + CONSOLE_VER], ['Target', 'HG8245H5 V5R019C00S105'], ['Principle', 'Router data stays local. Public IP lookup uses ipapi.co with ipify fallback.']]) +
    '<div class="toolbar"><button class="btn primary" id="diag-report">Report for ISP</button><button class="btn" id="snap-dl">Download snapshot</button><button class="btn" id="snap-copy">Copy snapshot</button></div><div class="msg" id="snap-msg"></div><p class="dim" style="font-size:12px">Report: a status summary for your ISP. Snapshot: raw data without passwords for debugging.</p></div>';
  var labHtml = '<h2 class="sec"><span class="n">c</span> Lab endpoint</h2><div class="panel">' +
    '<p class="dim" style="font-size:13px;margin:0 0 8px">Scan hidden pages with the active session (GET only, safe). Click Dump on each data row and include the dumps when reporting an issue.</p>' +
    '<div class="toolbar"><button class="btn primary" id="lab-run">Start scan (' + LAB_PATHS.length + ' path' + (LAB_PATHS.length === 1 ? '' : 's') + ')</button><button class="btn" id="lab-copy">Copy report</button></div>' +
    '<div class="msg" id="lab-msg"></div>' +
    '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Path</th><th>Status</th><th>Bytes</th><th>Info</th><th></th></tr></thead><tbody id="lab-rows">' + labRowsHtml() + '</tbody></table></div></div>';
  var expertHtml = '<h2 class="sec"><span class="n">d</span> Expert mode</h2><div class="panel">' +
    '<p style="font-size:14px"><b>Official Telnet:</b> sign in as telecomadmin, open Advanced &gt; Security &gt; Device Access Control, New, allow TELNET from LAN. Verify: <span class="mono">telnet ' + esc(ROUTER_HOST) + '</span> then the Huawei Home Gateway banner. Turn it off after use, never from WAN.</p>' +
    '<p style="font-size:14px"><b>Ping from router:</b> in the stock UI (Maintenance &gt; Maintenance: Target + WAN + Start).</p>' +
    '<div class="warnbox">Do not factory reset (physical button, restore menu, node reset): it wipes the PPPoE/VLAN config, internet stays down until re-provisioning.</div></div>';
  return ispHtml + supHtml + labHtml + expertHtml + attrHtml + aboutHtml;
}

function navIsOpen(k) {
  if (S.navOpen[k] !== undefined) return !!S.navOpen[k];
  return S.tab === k;
}
function navSave() {
  try { localStorage.setItem('hgconsole-nav', JSON.stringify(S.navOpen)); } catch (e) {}
}
function subBtnsHtml(k) {
  var subs = SUBS[k];
  if (!subs || S.tab !== k || !navIsOpen(k)) return '';
  var cur = S.sub[k] || subs[0][0];
  var tabLabel = (TABS.filter(function (t) { return t[0] === k; })[0] || [])[1] || k;
  return '<div class="s-subs" role="group" aria-label="Subpages: ' + esc(tabLabel) + '">' + subs.map(function (s) {
    return '<button class="sub-btn" data-sub="' + k + ':' + s[0] + '" aria-current="' + (cur === s[0]) + '">' + esc(s[1]) + '</button>';
  }).join('') + '</div>';
}
var ADMIN_GATED = ['Config', 'Firewall', 'Time', 'ARP', 'ONT-auth'];
function isLimited() { return !!(S.role && S.role.type === '1'); }
function roleLabel() {
  if (!S.role) return 'Unknown';
  if (S.role.type === '0') return S.role.user + ' · Super-admin';
  if (S.role.type === '1') return S.role.user + ' · Normal';
  return S.role.user;
}
async function loadRole() {
  try {
    var r = parseRole(await apiText('index.asp'));
    if (r && (!S.role || S.role.user !== r.user)) { S.role = r; snapTab(S.tab); render(); restoreTab(S.tab); }
    else if (r) S.role = r;
  } catch (e) {}
}
function serverBase() {
  try { if (window.__HGCONSOLE_SERVER) return String(window.__HGCONSOLE_SERVER).replace(/\/+$/, ''); } catch (e) {}
  return 'http://127.0.0.1:18745';
}
var WAP_QUICK = [['Version', 'display version'], ['System', 'display sysinfo'], ['CPU', 'display cpu info'], ['Memory', 'display memory info'], ['Optics', 'display optic'], ['WiFi clients', 'display wifi associate'], ['Signal', 'display wlan stainfo'], ['Neighbors', 'display wifi neighbor'], ['SN', 'display sn'], ['Device info', 'display deviceInfo'], ['ONU', 'display onu info'], ['Optical mode', 'display optmode'], ['Board temp', 'display board-temperatures']];
async function telnetRun(cmd) {
  var res;
  try {
    res = await fetchT(serverBase() + '/telnet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cmd: cmd, password: S.telnetPw, host: location.hostname }) }, 50000);
  } catch (e) { throw new Error('bridge-down'); }
  if (!res.ok && res.status === 404) throw new Error('bridge-old');
  var j = null;
  try { j = await res.json(); } catch (e) {}
  if (!j) throw new Error('bridge-down');
  return j;
}
function bridgeOldMsg(e) { return e && e.message === 'bridge-old' ? 'Console server is outdated. Restart run.cmd (Ctrl+C, double-click it again).' : 'Console server unreachable. Make sure run.cmd is running.'; }
async function onWapRun(cmd) {
  var msg = document.getElementById('wap-msg'), out = document.getElementById('wap-out');
  if (!msg || !out) return;
  if (!S.telnetPw) { msg.className = 'msg err'; msg.textContent = 'Enter the root password first.'; return; }
  msg.className = 'msg'; msg.textContent = 'Running ' + cmd + '…'; out.style.display = 'none';
  var cp0 = document.getElementById('wap-copy'); if (cp0) cp0.style.display = 'none';
  try {
    var r = await telnetRun(cmd);
    msg = document.getElementById('wap-msg') || msg; out = document.getElementById('wap-out') || out;
    if (r.ok) {
      out.textContent = r.output || '(empty)';
      out.style.display = '';
      var cp = document.getElementById('wap-copy'); if (cp) cp.style.display = '';
      var outLen = (r.output || '').length;
      msg.className = 'msg ok'; msg.textContent = 'OK (' + outLen + ' byte' + (outLen === 1 ? '' : 's') + ').';
    } else { msg.className = 'msg err'; msg.textContent = r.error || 'Failed.'; }
  } catch (e) { msg = document.getElementById('wap-msg') || msg; msg.className = 'msg err'; msg.textContent = bridgeOldMsg(e); }
}
async function onSigLoad() {
  var msg = document.getElementById('sig-msg'), out = document.getElementById('sig-out');
  if (!msg || !out) return;
  if (!S.telnetPw) { msg.className = 'msg err'; msg.textContent = 'Enter the root password in the WAP CLI section first.'; return; }
  msg.className = 'msg'; msg.textContent = 'Reading signal via Telnet…'; out.innerHTML = '';
  try {
    var r = await telnetRun('display wlan stainfo');
    if (!r.ok) { msg.className = 'msg err'; msg.textContent = r.error || 'Failed.'; return; }
    var rows = parseStainfo(r.output);
    if (!rows.length) { msg.className = 'msg err'; msg.textContent = 'No STA data read. Try again.'; return; }
    out.innerHTML = '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>MAC</th><th>SSID</th><th>Band</th><th>RSSI</th><th>Quality</th><th>Tx</th></tr></thead><tbody>' +
      rows.map(function (s) {
        return '<tr><td data-h="MAC" class="mono">' + esc(s.mac) + '</td><td data-h="SSID">' + esc(s.ssid) + '</td><td data-h="Band" class="mono">' + esc(s.band) + '</td><td data-h="RSSI" class="mono">' + esc(s.rssi) + '</td><td data-h="Quality" class="mono">' + esc(s.quality) + '</td><td data-h="Tx" class="mono">' + esc(s.tx) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    msg.className = 'msg ok'; msg.textContent = rows.length + ' devices found, strongest first.';
  } catch (e) { msg.className = 'msg err'; msg.textContent = bridgeOldMsg(e); }
}
function tabSuper() {
  var rl = S.role ? esc(S.role.user) + ' · ' + (S.role.type === '0' ? 'Super-admin' : (S.role.type === '1' ? 'Normal' : '?')) : 'Unknown';
  var cli = '<h2 class="sec"><span class="n">a</span>WAP CLI</h2><div class="panel">' +
    '<p class="dim" style="margin-top:0">Web: <b>' + rl + '</b> · ' + stockLink('html/ssmp/accoutcfg/account.asp', 'Change password (stock UI)') + '</p>' +
    '<p class="dim">display commands (read-only) via the console server to root Telnet. The password stays in this tab only and is not stored.</p>' +
    '<div class="formline"><div class="field"><label for="wap-pw">Root password</label><input id="wap-pw" type="password" autocomplete="new-password" name="hgconsole-new-rootpw" value="' + esc(S.telnetPw) + '"></div></div>' +
    '<p class="dim" style="font-size:12px;margin:0 0 8px">Not the Support/Admin web password. This is the root Telnet account password. Forgot it? System &gt; Config &gt; Audit from router.</p>' +
    '<div class="toolbar" role="group" aria-label="Quick commands">' + WAP_QUICK.map(function (q, i) { return '<button class="btn small" data-wap="' + i + '">' + esc(q[0]) + '</button>'; }).join('') + '</div>' +
    '<div class="formline"><div class="field" style="flex:1"><label for="wap-cmd">Custom command (display …)</label><input id="wap-cmd" type="text" autocomplete="off" spellcheck="false" placeholder="display …"></div><button class="btn primary" id="wap-run">Run</button></div>' +
    '<div class="msg" id="wap-msg"></div><pre class="term" id="wap-out" style="display:none"></pre><div class="toolbar"><button class="btn small" id="wap-copy" style="display:none">Copy output</button></div></div>';
  var sig = '<h2 class="sec"><span class="n">b</span>WiFi signal</h2><div class="panel">' +
    '<p class="dim" style="margin-top:0">Per-device RSSI from Telnet (not available over the web).</p>' +
    '<div class="toolbar"><button class="btn primary" id="sig-load">Load signal</button></div><div class="msg" id="sig-msg"></div><div id="sig-out"></div></div>';
  return cli + sig;
}
function render() {
  var root = $('#hgconsole');
  var bodies = {
    overview: tabOverview, wifi: tabWifi, diagnostics: tabDiagnostics,
    advanced: tabAdvanced, network: tabNetwork, system: tabSystem, super: tabSuper, help: tabHelp
  };
  var groups = [['Main', ['overview', 'wifi', 'diagnostics']], ['Manage', ['advanced', 'network', 'system', 'super']], ['Info', ['help']]];
  var icons = { overview: 'home', wifi: 'wifi', diagnostics: 'pulse', advanced: 'lock', network: 'globe', system: 'chip', super: 'term', help: 'help' };
  var names = {};
  TABS.forEach(function (t) { names[t[0]] = t[1]; });
  var bodyHtml = '';
  try { bodyHtml = paginate(S.tab, bodies[S.tab]()); }
  catch (e) {
    S.tab = 'overview';
    try { bodyHtml = bodies.overview(); }
    catch (e2) { bodyHtml = '<div class="panel"><div class="state"><p class="t">Render failed</p><p>Reload the page.</p></div></div>'; }
  }
  root.innerHTML =
    '<div class="shell"><aside class="side">' +
    '<div class="s-brand"><span class="mark">' + ICONS.globe + '</span><div><b>Console ' + esc(S.model) + '</b><small>' + esc(ROUTER_HOST) + '</small><span class="role-pill' + (isLimited() ? ' limited' : '') + '">' + esc(roleLabel()) + '</span></div></div>' +
    '<nav class="s-nav" aria-label="Console navigation"><div role="tablist" aria-orientation="vertical">' +
    groups.map(function (g) {
      return '<div class="s-group">' + g[0] + '</div>' + g[1].map(function (k) {
        return '<button class="nav-btn" role="tab" id="tab-' + k + '" aria-controls="tab-body" aria-selected="' + (S.tab === k) + '" tabindex="' + (S.tab === k ? '0' : '-1') + '" data-tab="' + k + '"' + (SUBS[k] ? ' aria-expanded="' + navIsOpen(k) + '"' : '') + '>' + ICONS[icons[k]] + ' <span>' + names[k] + '</span>' + (SUBS[k] ? ICONS.chev : '') + '</button>' + subBtnsHtml(k);
      }).join('');
    }).join('') + '</div></nav>' +
    '<div class="s-actions">' +
    '<button class="btn" id="btn-theme" title="Theme: dark, light, or follow system">' + themeLabel() + '</button>' +
    '<button class="btn" id="btn-palette" title="Find page (Ctrl K)">' + ICONS.search + ' Find page</button>' +
    '<button class="btn" id="btn-refresh">' + ICONS.refresh + ' Reload data</button>' +
    '<button class="btn danger" id="btn-reboot">' + ICONS.power + ' Reboot</button>' +
    '<button class="btn" id="btn-stock">' + ICONS.revert + ' Stock UI</button>' +
    '<button class="btn" id="btn-logout">' + ICONS.out + ' Log out</button></div>' +
    '</aside><main class="main"><div class="wrap">' +
    '<div id="tab-body" role="tabpanel" aria-labelledby="tab-' + S.tab + '">' + bodyHtml + '</div>' +
    '<div class="foot"><span>Router data stays local. Public IP lookup uses ipapi.co with ipify fallback.</span><span>Saving WiFi makes the radio reconnect briefly.</span><span>Console v' + CONSOLE_VER + '</span></div>' +
    '</div></main></div>';
  bindShell(root);
  bindTab(root);
  var sel = root.querySelector('[data-tab="' + S.tab + '"]');
  if (sel && sel.scrollIntoView) sel.scrollIntoView({ inline: 'nearest', block: 'nearest' });
}
function bindShell(root) {
  var all = root.querySelectorAll('[data-tab]');
  Array.prototype.forEach.call(all, function (b, i) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-tab');
      if (SUBS[k] && S.tab === k) {
        S.navOpen[k] = !navIsOpen(k);
        navSave();
        snapTab(S.tab); render(); restoreTab(S.tab);
      } else {
        if (SUBS[k] && !navIsOpen(k)) { S.navOpen[k] = true; navSave(); }
        switchTab(k);
      }
    });
    b.addEventListener('keydown', function (e) {
      var j = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % all.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i + all.length - 1) % all.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = all.length - 1;
      if (j != null) {
        e.preventDefault();
        switchTab(all[j].getAttribute('data-tab'));
        var nb = root.querySelector('[data-tab="' + all[j].getAttribute('data-tab') + '"]');
        if (nb) nb.focus();
      }
    });
  });
  $('#btn-refresh', root).addEventListener('click', function () { loadAll(true); });
  $('#btn-reboot', root).addEventListener('click', onReboot);
  $('#btn-stock', root).addEventListener('click', function () {
    try { sessionStorage.setItem(OFF_KEY, OFF_VAL); } catch (e) {}
    location.href = '/index.asp';
  });
  $('#btn-logout', root).addEventListener('click', function () { doLogout(); });
  $('#btn-theme', root).addEventListener('click', function () { cycleTheme(); });
  $('#btn-palette', root).addEventListener('click', function () { openPalette(); });
}
function bindEye(btn, inp) {
  if (!btn || !inp) return;
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', function () {
    if (!inp.isConnected) return;
    var show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    btn.setAttribute('aria-pressed', show ? 'true' : 'false');
    btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    btn.setAttribute('title', show ? 'Hide password' : 'Show password');
    if (show) btn.classList.add('icon-on'); else btn.classList.remove('icon-on');
    btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
    if (show) setTimeout(function () {
      if (!inp.isConnected) return;
      inp.type = 'password';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Show password');
      btn.setAttribute('title', 'Show password');
      btn.classList.remove('icon-on');
      btn.innerHTML = ICONS.eye;
    }, 15000);
  });
}
function bindTab(root) {
  Array.prototype.forEach.call(root.querySelectorAll('[data-filter]'), function (b) {
    b.addEventListener('click', function () {
      S.filter = b.getAttribute('data-filter');
      Array.prototype.forEach.call(root.querySelectorAll('[data-filter]'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $('#dev-list', root).innerHTML = deviceRowsHtml();
    });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-sub]'), function (b) {
    b.addEventListener('click', function () {
      var p = b.getAttribute('data-sub').split(':');
      switchSub(p[0], p[1]);
    });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-subm]'), function (b) {
    b.addEventListener('click', function () {
      var p = b.getAttribute('data-subm').split(':');
      switchSub(p[0], p[1]);
    });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-wap]'), function (b) {
    b.addEventListener('click', function () { onWapRun(WAP_QUICK[parseInt(b.getAttribute('data-wap'), 10)][1]); });
  });
  var wapPw = $('#wap-pw', root);
  if (wapPw) wapPw.addEventListener('input', function (e) { S.telnetPw = e.target.value; });
  on('wap-run', 'click', function () {
    var el = document.getElementById('wap-cmd');
    var cmd = el ? el.value.trim() : '';
    if (!/^display\s+\S/i.test(cmd)) { var m = document.getElementById('wap-msg'); if (m) { m.className = 'msg err'; m.textContent = 'Only display … commands are allowed.'; } return; }
    onWapRun(cmd.replace(/\s+/g, ' '));
  });
  on('wap-copy', 'click', function () {
    var out = document.getElementById('wap-out');
    if (out) copyText(out.textContent, document.getElementById('wap-msg'), 'Output copied.');
  });
  on('sig-load', 'click', onSigLoad);
  on('pubip-check', 'click', function () { S.pubip = null; loadPubIp(); });
  var q = $('#q', root);
  if (q) q.addEventListener('input', function (e) {
    S.qRaw = e.target.value;
    S.q = e.target.value.trim().toLowerCase();
    $('#dev-list', root).innerHTML = deviceRowsHtml();
  });
  var devList = $('#dev-list', root);
  if (devList) devList.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-devlabel]') : null;
    if (b) { e.preventDefault(); onDevLabelEdit(b); }
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-eye]'), function (b) {
    bindEye(b, root.querySelector('input[data-f="password"][data-i="' + b.getAttribute('data-eye') + '"]'));
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-eyetarget]'), function (b) {
    bindEye(b, document.getElementById(b.getAttribute('data-eyetarget')));
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-reveal]'), function (b) {
    b.addEventListener('click', function (ev) { ev.preventDefault(); onRevealPsk(parseInt(b.getAttribute('data-reveal'), 10), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-save]'), function (b) {
    b.addEventListener('click', function () { onSaveWifi(parseInt(b.getAttribute('data-save'), 10), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-qr]'), function (b) {
    b.addEventListener('click', function () { onWifiQr(parseInt(b.getAttribute('data-qr'), 10)); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-pbc]'), function (b) {
    b.addEventListener('click', function () { onPbc(parseInt(b.getAttribute('data-pbc'), 10), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-unmac]'), function (b) {
    b.addEventListener('click', function () { onDelMac(b.getAttribute('data-unmac'), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-undhcp]'), function (b) {
    b.addEventListener('click', function () { onDelDhcp(b.getAttribute('data-undhcp'), b); });
  });
  var dhAdd = $('#dhcp-add', root);
  if (dhAdd) dhAdd.addEventListener('click', onAddDhcp);
  var dmzSet = $('#dmz-set', root);
  if (dmzSet) dmzSet.addEventListener('click', function () { onSetDmz(true); });
  var dmzOff = $('#dmz-off', root);
  if (dmzOff) dmzOff.addEventListener('click', function () { onSetDmz(false); });
  var cfgDl = $('#cfg-dl', root);
  if (cfgDl) cfgDl.addEventListener('click', onCfgDl);
  function on(id, ev, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  }
  Array.prototype.forEach.call(root.querySelectorAll('[data-dnspreset]'), function (b) {
    b.addEventListener('click', function () { onDnsPreset(parseInt(b.getAttribute('data-dnspreset'), 10)); });
  });
  var anOut = $('#cfg-an-out', root);
  if (anOut) anOut.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-crack],[data-hc],[data-crackcli],[data-hccli]') : null;
    if (!b) return;
    if (b.hasAttribute('data-crack')) onCrackOpen(false, b.getAttribute('data-crack'));
    else if (b.hasAttribute('data-hc')) onHcRow(false, b.getAttribute('data-hc'));
    else if (b.hasAttribute('data-crackcli')) onCrackOpen(true, b.getAttribute('data-crackcli'));
    else onHcRow(true, b.getAttribute('data-hccli'));
  });
  on('dns-custom', 'click', onDnsCustom);
  on('cfg-an', 'click', onCfgAnalyze);
  on('cfg-live', 'click', onCfgLive);
  on('cfg-patch', 'click', onCfgPatch);
  on('cfg-target', 'input', function () {
    var t = document.getElementById('cfg-target'), x = document.getElementById('cfg-newpass-x');
    if (x) x.textContent = (t && t.value.trim()) || 'telecomadmin';
  });
  on('cfg-up-patch', 'click', function () { onCfgUpload('patch'); });
  on('cfg-up-orig', 'click', function () { onCfgUpload('orig'); });
  on('cfg-crack-go', 'click', onCrackStart);
  on('cfg-crack-stop', 'click', onCrackStop);
  on('cfg-crack-hc', 'click', onHcCopyBtn);
  on('dns-restore', 'click', onDnsRestore);
  on('dhcp-srv-save', 'click', onDhcpSrvSave);
  on('host-add', 'click', onDnsHostAdd);
  on('pm-add', 'click', onPortAdd);
  on('fw-set', 'click', onFirewallSet);
  on('upnp-toggle', 'click', onUpnpToggle);
  on('acl-lan', 'click', function () { onAclToggle('lan'); });
  on('acl-wifi', 'click', function () { onAclToggle('wifi'); });
  on('acc-pw-save', 'click', onAccPwSave);
  on('loid-eye', 'click', onLoidToggle);
  on('speed-run', 'click', onSpeedRun);
  on('tach-probe', 'click', probeServer);
  on('debug-dl', 'click', onDebugLog);
  on('debug-view', 'click', onDebugView);
  on('log-analyze', 'click', onLogAnalyze);
  on('dbg-q', 'input', dbgRender);
  Array.prototype.forEach.call(root.querySelectorAll('[data-dbgf]'), function (b) {
    b.addEventListener('click', function () {
      var q = document.getElementById('dbg-q');
      if (q) { q.value = b.getAttribute('data-dbgf'); dbgRender(); }
    });
  });
  on('lab-run', 'click', onLabRun);
  on('lab-copy', 'click', onLabCopy);
  on('nh-copy', 'click', onNhCopy);
  on('diag-report', 'click', onDiagReport);
  on('notif-toggle', 'click', onNotifToggle);
  on('snap-dl', 'click', onSnapDl);
  on('snap-copy', 'click', onSnapCopy);
  bindLabPrev(root);
  on('parental-add', 'click', onParentalAdd);
  on('ddns-add', 'click', onDdnsAdd);
  on('prof-save', 'click', onProfileSave);
  on('prof-export', 'click', onProfileExport);
  on('prof-file', 'change', onProfileImport);
  Array.prototype.forEach.call(root.querySelectorAll('[data-undnshost]'), function (b) {
    b.addEventListener('click', function () { onDnsHostDel(b.getAttribute('data-undnshost'), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-undpmap]'), function (b) {
    b.addEventListener('click', function () { onPortDel(b.getAttribute('data-undpmap'), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-wa-save]'), function (b) {
    b.addEventListener('click', function () { onWlanAdvSave(b.getAttribute('data-wa-save'), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-unparental]'), function (b) {
    b.addEventListener('click', function () { onParentalDel(b.getAttribute('data-unparental'), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-unddns]'), function (b) {
    b.addEventListener('click', function () { onDdnsDel(b.getAttribute('data-unddns'), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-prof-apply]'), function (b) {
    b.addEventListener('click', function () { onProfileApply(parseInt(b.getAttribute('data-prof-apply'), 10), b); });
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-prof-del]'), function (b) {
    b.addEventListener('click', function () { onProfileDel(parseInt(b.getAttribute('data-prof-del'), 10)); });
  });
  var staQ = $('#sta-q', root);
  if (staQ) staQ.addEventListener('click', onStaQuery);
  var napQ = $('#nap-q', root);
  if (napQ) napQ.addEventListener('click', onNapQuery);
  var staLog = $('#sta-log', root);
  if (staLog) staLog.addEventListener('click', onStaLog);
  var topoQ = $('#topo-q', root);
  if (topoQ) topoQ.addEventListener('click', onTopoQuery);
  var voipR = $('#voip-restart', root);
  if (voipR) voipR.addEventListener('click', onVoipRestart);
  on('sntp-save', 'click', onSntpSave);
  on('arp-run', 'click', onArpRun);
  Array.prototype.forEach.call(root.querySelectorAll('[data-ntpsel]'), function (sel) {
    sel.addEventListener('change', function () {
      var wrap = document.getElementById('sntp-ntp' + sel.getAttribute('data-ntpsel') + '-wrap');
      if (wrap) wrap.style.display = sel.value === '__custom' ? '' : 'none';
    });
  });
}
function paginate(tabKey, html) {
  var subs = SUBS[tabKey];
  if (!subs) return html;
  var tmp = document.createElement('div');
  tmp.innerHTML = html;
  var pages = [{ nodes: [] }];
  Array.prototype.forEach.call(Array.prototype.slice.call(tmp.childNodes), function (node) {
    if (node.nodeType === 1 && node.tagName === 'H2' && node.classList.contains('sec')) {
      pages.push({ nodes: [node] });
    } else pages[pages.length - 1].nodes.push(node);
  });
  if (!pages[0].nodes.length) pages.shift();
  while (pages.length < subs.length) pages.push({ nodes: [] });
  var idx = 0;
  subs.forEach(function (s, i) { if (s[0] === (S.sub[tabKey] || subs[0][0])) idx = i; });
  S.sub[tabKey] = subs[idx][0];
  var nav = '<div class="toolbar subnav" role="group" aria-label="Sub-page">' + subs.map(function (s, i) {
    return '<button class="chip" data-subm="' + tabKey + ':' + s[0] + '" aria-pressed="' + (i === idx) + '">' + esc(s[1]) + '</button>';
  }).join('') + '</div>';
  var wrap = document.createElement('div');
  wrap.innerHTML = nav;
  var body = document.createElement('div');
  pages[idx].nodes.forEach(function (n) { body.appendChild(n); });
  wrap.appendChild(body);
  return wrap.innerHTML;
}
function switchSub(tabKey, key) {
  var subs = SUBS[tabKey];
  if (!subs) return;
  if ((S.sub[tabKey] || subs[0][0]) === key) return;
  snapTab(S.tab);
  S.sub[tabKey] = key;
  try { localStorage.setItem('hgconsole-sub', JSON.stringify(S.sub)); } catch (e) {}
  render();
  restoreTab(S.tab);
}
var REDUCED = false;
try { REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
function gaugeMax(peak) {
  if (peak <= 10) return 10;
  if (peak <= 50) return 50;
  if (peak <= 100) return 100;
  if (peak <= 200) return 200;
  if (peak <= 500) return 500;
  if (peak <= 1000) return 1000;
  return 2500;
}
function gaugeSet(v, max) {
  var arc = document.getElementById('gauge-arc'), val = document.getElementById('gauge-val');
  if (!arc || !val) return;
  arc.style.strokeDashoffset = (251.2 * (1 - Math.min(Math.max(v, 0), max) / max)).toFixed(1);
  val.textContent = v.toFixed(1);
}
function gaugeLoop() {
  if (!S.speedRunning) return;
  S.speedShown += (S.speedTarget - S.speedShown) * (REDUCED ? 1 : 0.18);
  if (Math.abs(S.speedTarget - S.speedShown) < 0.05) S.speedShown = S.speedTarget;
  gaugeSet(S.speedShown, gaugeMax(Math.max(S.speedPeak, S.speedShown, 1)));
  requestAnimationFrame(gaugeLoop);
}
function switchTab(name) {
  if (S.tab === name) return;
  if (name !== 'diagnostics' && S.speedRunning) { S.speedRunning = false; S.speedStopped = true; if (S.speedAbort) S.speedAbort(); }
  S.labRunning = false;
  S.labGen = (S.labGen || 0) + 1;
  if (typeof crackJob !== 'undefined' && crackJob) crackJob.stop = true;
  if (SUBS[name] && !navIsOpen(name)) { S.navOpen[name] = true; navSave(); }
  snapTab(S.tab);
  try { localStorage.setItem('hgconsole-tab', name); } catch (e) {}
  S.tab = name;
  var keep = drafts[draftKey(name)];
  render();
  if (keep) restoreTab(name);
  var nb = document.querySelector('#hgconsole [data-tab="' + name + '"]');
  if (nb && document.activeElement && document.activeElement.getAttribute('role') === 'tab') nb.focus();
  if (!S.loaded[name]) loadTab(name);
}
async function loadTab(name) {
  if (S.tab !== name) { S.loaded[name] = false; return; }
  var live = function () { return document.getElementById('tab-body'); };
  var body = live();
  if (body) body.innerHTML = '<div class="panel"><div class="state"><p class="t">Loading…</p><p>Contacting ' + esc(ROUTER_HOST) + '</p></div></div>';
  try {
    if (name === 'overview') { await loadDevices(); await loadWan(); await loadStaQuiet(); loadPubIp(); }
    else if (name === 'wifi') { await loadRadios(); await loadWlanInfoOnly(); await loadStaQuiet(); }
    else if (name === 'diagnostics') { await loadDevices(); await loadWan(); await loadSys(); await loadSelfTest(); }
    else if (name === 'advanced') { await loadWan(); await loadAdvanced(); }
    else if (name === 'network') { await loadWan(); await loadRadios(); await loadNetwork(); }
    else if (name === 'system') { await loadSys(); await loadWan(); await loadProvVoipHome(); await loadStatusExtra(); await loadFwProbe(); }
    else if (name === 'help') { await loadSupport(); }
    else if (name === 'super') { if (!S.role) await loadRole(); }
    if (S.tab !== name) return;
    S.loaded[name] = true;
    availTick(false);
    S.updated = now();
    render();
    restoreTab(name);
  } catch (e) {
    if (e && e.expired) return boot(true);
    if (S.tab !== name) return;
    var b = live();
    if (b) b.innerHTML = '<div class="panel"><div class="state"><p class="t">Load failed</p><p>The router did not respond.</p><button class="btn primary" id="tab-retry">Try again</button></div></div>';
    var r = document.getElementById('tab-retry');
    if (r) r.addEventListener('click', function () { loadTab(name); });
  }
}

function field(i, f) {
  var el = document.querySelector('#hgconsole [data-i="' + i + '"][data-f="' + f + '"]');
  if (!el) return '';
  return el.type === 'checkbox' ? el.checked : el.value;
}
function withCoverFailed(res) {
  return !res.ok && (res.code === 'unknown' || String(res.code).indexOf('http-') === 0);
}
async function startPbc(r) {
  // Same instance convention as parseWlan: .1 is 2G, .2 is 5G.
  var inst = String(r.domain || '').split('.').pop();
  var freq = inst === '2' ? '5G' : inst === '1' ? '2G' : (r.band === '5G' ? '5G' : '2G');
  var token = '';
  try { token = await pageToken(WLAN_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var resp = await fetchT('/html/amp/wlanbasic/WpsPBC.cgi?freq=' + freq + '&RequestFile=' + WLAN_PAGE, {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'x.X_HW_Token=' + encodeURIComponent(token)
  });
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (!resp.ok) return 'http-' + resp.status;
  return parseErrCode(text);
}
async function onPbc(i, btn) {
  var r = S.radios[i];
  if (!r) return;
  if (!confirm('Start WPS PBC on ' + r.ssid + '? Pairing window about 2 minutes.')) return;
  var msg = document.getElementById('msg' + i);
  if (!msg) return;
  btn.disabled = true;
  msg.className = 'msg'; msg.textContent = 'Sending…';
  try {
    var err = await startPbc(r);
    msg = document.getElementById('msg' + i) || msg;
    if (err === '0x0') msg.className = 'msg ok', msg.textContent = 'PBC active for about 2 minutes. Pair from the device now.';
    else if (err === '0x1') msg.className = 'msg err', msg.textContent = 'Rejected by the router (permissions or WPS off). Check WPS on this radio or try another account.';
    else if (err) msg.className = 'msg err', msg.textContent = 'Failed (' + err + '). Try again.';
    else msg.className = 'msg err', msg.textContent = 'Unknown response. Try pairing for 2 minutes; if it fails, WPS is off on this radio.';
  } catch (e) {
    if (e && e.expired) return boot(true);
    msg = document.getElementById('msg' + i) || msg;
    msg.className = 'msg err'; msg.textContent = 'Connection to the router failed. Check it and try again.';
  }
  var lb = document.querySelector('#hgconsole [data-pbc="' + i + '"]');
  if (lb) lb.disabled = false;
}
async function onSaveWifi(i, btn) {
  if (saving) return;
  saving = true;
  var r = S.radios[i];
  var msg = $('#msg' + i);
  if (!r || !msg) { saving = false; return; }
  function fail(t) {
    msg = document.getElementById('msg' + i) || msg;
    msg.className = 'msg err'; msg.textContent = t;
    var liveBtn = document.querySelector('#hgconsole [data-save="' + i + '"]');
    if (liveBtn) liveBtn.disabled = false;
    saving = false;
  }
  if (r.partial) return fail('Radio data incomplete. Change via the stock UI.');
  var vals = {
    ssid: String(field(i, 'ssid')),
    password: String(field(i, 'password')),
    advertised: !!field(i, 'advertised'),
    enabled: !!field(i, 'enabled')
  };
  if (!vals.ssid.trim()) return fail('SSID cannot be empty.');
  if (new TextEncoder().encode(vals.ssid).length > 32) return fail('SSID must be at most 32 bytes.');
  if (r.masked && !vals.password) vals.password = null;
  if (r.masked && /^\*+$/.test(vals.password || '')) vals.password = null;
  if (vals.password != null && vals.password !== '' && new TextEncoder().encode(vals.password).length < 8) return fail('Password must be at least 8 bytes.');
  if (vals.password != null && new TextEncoder().encode(vals.password).length > 63) return fail('Password must be at most 63 bytes.');
  if (vals.password === '' && !r.masked && r.password) {
    if (!confirm('Password left blank. The router may reject it or open the WiFi. Continue?')) {
      var lb = document.querySelector('#hgconsole [data-save="' + i + '"]');
      if (lb) lb.disabled = false;
      saving = false;
      return;
    }
  }
  if (vals.password != null && vals.password !== '' && !/11i|WPA/i.test(r.beaconType || '')) return fail('This radio is detected as open. Clear the password or check the stock UI.');
  btn.disabled = true;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await saveWifi(r, vals, true);
    if (!res.ok && withCoverFailed(res)) res = await saveWifi(r, vals, false);
    msg = document.getElementById('msg' + i) || msg;
    if (res.ok) {
      var vc = await verifyRead(WLAN_PAGE, 'stWlan', parseWlan).catch(rethrowExpired);
      var vr = vc ? vc.filter(function (x) { return x.domain === r.domain; })[0] : null;
      msg = document.getElementById('msg' + i) || msg;
      if (vr) {
        var idx = {}; vc.forEach(function (x) { idx[x.domain] = x; });
        var merged = S.radios.map(function (x) { return idx[x.domain] || x; });
        vc.forEach(function (x) { if (!S.radios.some(function (y) { return y.domain === x.domain; })) merged.push(x); });
        S.radios = merged;
        var authOk = vr.beaconType === r.beaconType && vr.authMode === r.authMode && vr.encModes === r.encModes;
        var seen = vr.ssid === vals.ssid && vr.enabled === vals.enabled && vr.advertised === vals.advertised && authOk;
        msg.className = seen ? 'msg ok' : 'msg err';
        if (!seen) msg.textContent = 'The router replied OK but the values do not match yet. Reload and check.';
        else if (r.masked && vals.password == null) msg.textContent = 'Saved and verified. Password unchanged.';
        else if (vals.password != null && vals.password !== '') msg.textContent = 'Saved and verified. The radio reconnects briefly. (password cannot be read back)';
        else msg.textContent = 'Saved and verified. The radio reconnects briefly.';
      } else {
        r.ssid = vals.ssid; r.advertised = vals.advertised; r.enabled = vals.enabled;
        if (vals.password != null) { r.password = vals.password; r.masked = false; }
        msg.className = 'msg ok'; msg.textContent = 'Sent, not verified yet. Reload to check.';
      }
    } else if (res.code === '0x1') {
      msg.className = 'msg err'; msg.textContent = 'Rejected by the router (permissions). Try another account or the stock UI.';
    } else if (res.code === 'unknown') {
      msg.className = 'msg err'; msg.textContent = 'Unknown response. Reload and check whether it was saved.';
    } else {
      msg.className = 'msg err'; msg.textContent = 'Failed (' + res.code + '). Try again or via the stock UI.';
    }
  } catch (e) {
    if (e && e.expired) { saving = false; return boot(true); }
    msg = document.getElementById('msg' + i) || msg;
    msg.className = 'msg err'; msg.textContent = 'Connection to the router failed. Check it and try again.';
  }
  var liveBtn = document.querySelector('#hgconsole [data-save="' + i + '"]');
  if (liveBtn) liveBtn.disabled = false;
  saving = false;
}
// Expired sessions propagate; call sites use .catch(rethrowExpired) so only other failures read as unverified.
async function verifyRead(page, hasMarker, parse, opts) {
  await sleep(800);
  var lastTxt = '';
  for (var i = 0; i < 3; i++) {
    var txt = await apiText(page);
    lastTxt = txt;
    if (txt.indexOf(hasMarker) >= 0) return parse(txt);
    if (i < 2) await sleep(800);
  }
  if (opts && opts.expectEmpty) {
    if (!lastTxt) throw new Error('verify-unreadable');
    var parsed = parse(lastTxt);
    var empty = Array.isArray(parsed) ? !parsed.length
      : (parsed && Array.isArray(parsed.list) ? !parsed.list.length
        : (parsed && Array.isArray(parsed.rules) ? !parsed.rules.length : false));
    if (empty) return parsed;
  }
  throw new Error('verify-unreadable');
}
async function onDelMac(domain, btn) {
  if (S.mac.whitelist) {
    var m0 = document.getElementById('mac-msg');
    if (m0) { m0.className = 'msg err'; m0.textContent = 'Whitelist mode: delete via the stock UI to avoid wrong blocks.'; }
    return;
  }
  var entry = S.mac.list.filter(function (e) { return e.domain === domain; })[0] || {};
  if (!confirm('Delete ' + (entry.mac || domain) + ' from the MAC filter (unblock)?')) return;
  btn.disabled = true;
  try {
    var res = await delMacFilter(domain);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(MAC_PAGE, 'stMacFilter', parseMacFilter, { expectEmpty: true }).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var gone = !check.list.some(function (e) { return e.domain === domain; });
    S.mac = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('mac-msg');
    if (m2) {
      m2.className = gone ? 'msg ok' : 'msg err';
      m2.textContent = gone ? 'Deleted and verified.' : 'Router replied OK but the entry is still there. Reload.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('mac-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onAddDhcp() {
  var macEl = document.getElementById('dhcp-mac'), ipEl = document.getElementById('dhcp-ip');
  var msg = document.getElementById('dhcp-msg');
  var mac = (macEl.value || '').trim().toUpperCase(), ip = (ipEl.value || '').trim();
  if (!validMac(mac)) { msg.className = 'msg err'; msg.textContent = 'Invalid MAC format. Example AA:BB:CC:DD:EE:FF.'; return; }
  var ipErr = checkLanIp(ip);
  if (ipErr) { msg.className = 'msg err'; msg.textContent = ipErr; return; }
  if (S.dhcpStatic.some(function (e) { return e.mac === mac || e.ip === ip; })) {
    msg.className = 'msg err'; msg.textContent = 'MAC or IP already listed.'; return;
  }
  msg.className = 'msg'; msg.textContent = 'Adding…';
  try {
    var res = await addDhcpStatic(mac, ip);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DHCPSTATIC_PAGE, 'stDhcp', parseDhcpStatic).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.some(function (e) { return e.mac === mac && e.ip === ip; });
    S.dhcpStatic = check;
    snapTab(S.tab);
    render();
    restoreTab(S.tab);
    var m2 = document.getElementById('dhcp-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet. Reload.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('dhcp-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onDelDhcp(domain, btn) {
  if (!confirm('Delete this DHCP reservation?')) return;
  btn.disabled = true;
  try {
    var res = await delDhcpStatic(domain);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DHCPSTATIC_PAGE, 'stDhcp', parseDhcpStatic, { expectEmpty: true }).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var gone = !check.some(function (e) { return e.domain === domain; });
    S.dhcpStatic = check;
    snapTab(S.tab);
    render();
    restoreTab(S.tab);
    var m2 = document.getElementById('dhcp-msg');
    if (m2) {
      m2.className = gone ? 'msg ok' : 'msg err';
      m2.textContent = gone ? 'Deleted and verified.' : 'Router replied OK but the entry is still there.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('dhcp-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onSetDmz(enable) {
  var ipEl = document.getElementById('dmz-ip'), msg = document.getElementById('dmz-msg');
  var ip = (ipEl.value || '').trim();
  if (enable) {
    var ipErr = checkLanIp(ip);
    if (ipErr) { msg.className = 'msg err'; msg.textContent = ipErr; return; }
  } else {
    ip = (S.dmz[0] && S.dmz[0].ip) || ip;
  }
  var existing = S.dmz.length ? S.dmz[0].domain : '';
  var w = inet();
  var xNode = existing || (w && w.domain ? w.domain.replace(/\.WAN(IP|PPP)Connection\.\d+$/, '') + '.X_HW_DMZ' : '');
  if (!xNode) { msg.className = 'msg err'; msg.textContent = 'DMZ domain unreadable. Reload the console and try again.'; return; }
  if (!enable && !existing) { msg.className = 'msg ok'; msg.textContent = 'DMZ is already off.'; return; }
  if (enable && !confirm('Turn on DMZ to ' + ip + '? Every port opens to that host.')) return;
  if (!enable && !confirm('Turn off DMZ?')) return;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setDmz(xNode, ip, !!existing, enable);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DMZ_PAGE, 'stDMZInfo', parseDmz).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    S.dmz = check;
    var cur = check.filter(function (e) { return e.domain === xNode; })[0] || null;
    var seen = enable ? (cur && cur.enabled && cur.ip === ip) : (!cur || !cur.enabled);
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('dmz-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? (enable ? 'DMZ on and verified.' : 'DMZ off and verified.') : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('dmz-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
function ntpFieldHtml(n, cur) {
  var custom = !cur || NTP_PRESETS.indexOf(cur) < 0;
  return '<div class="formline"><div class="field"><label for="sntp-ntp' + n + '-sel">NTP ' + n + '</label>' +
    '<select id="sntp-ntp' + n + '-sel" data-ntpsel="' + n + '" class="sel">' +
    '<option value="">Clear</option>' +
    NTP_PRESETS.map(function (o) { return '<option' + (o === cur ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
    '<option value="__custom"' + (custom && cur ? ' selected' : '') + '>Custom…</option></select></div>' +
    '<div class="field" id="sntp-ntp' + n + '-wrap" style="' + (custom ? '' : 'display:none') + '"><label for="sntp-ntp' + n + '">Custom</label><input type="text" id="sntp-ntp' + n + '" value="' + esc(custom ? cur : '') + '"></div></div>';
}
function ntpVal(n) {
  var sel = document.getElementById('sntp-ntp' + n + '-sel');
  if (!sel) return '';
  if (sel.value === '__custom') return (document.getElementById('sntp-ntp' + n).value || '').trim();
  return sel.value;
}
function validHost(s) {
  return s === '' || validIp(s) || /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/i.test(s);
}
async function setSntp(v, useRoot) {
  var token = '';
  try { token = await pageToken(SNTP_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var base = useRoot ? '/set.cgi' : '/html/ssmp/sntp/set.cgi';
  return cgiWrite(base + '?x=' + encodeURIComponent('InternetGatewayDevice.Time') + '&RequestFile=' + SNTP_PAGE, {
    'x.Enable': v.enable ? '1' : '0', 'x.NTPServer1': v.ntp1, 'x.NTPServer2': v.ntp2,
    'x.NTPServer3': v.ntp3, 'x.NTPServer4': v.ntp4, 'x.X_HW_WanName': v.wan, 'x.X_HW_Token': token
  });
}
async function runArpPing(v) {
  var token = '';
  try { token = await pageToken(ARPPING_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  return cgiWrite('/html/bbsp/arpping/add.cgi?x=InternetGatewayDevice.X_HW_ARPPingDiagnostics&RequestFile=' + ARPPING_PAGE, {
    'x.ARPPingEnable': v.enable ? '1' : '0', 'x.WanName': v.wan,
    'x.ARPPingInterval': v.interval, 'x.ARPPingNumberOfRepetitions': v.repeat, 'x.X_HW_Token': token
  });
}
async function onArpRun() {
  var msg = document.getElementById('arp-msg');
  var interval = (document.getElementById('arp-interval').value || '').trim();
  var repeat = (document.getElementById('arp-repeat').value || '').trim();
  var wan = document.getElementById('arp-wan').value;
  if (!/^\d+$/.test(interval) || !/^\d+$/.test(repeat)) { msg.className = 'msg err'; msg.textContent = 'Interval and repeat must be numbers.'; return; }
  if (!wan) { msg.className = 'msg err'; msg.textContent = 'Select a WAN.'; return; }
  msg.className = 'msg'; msg.textContent = 'Running…';
  try {
    var res = await runArpPing({ enable: document.getElementById('arp-enable').checked, wan: wan, interval: interval, repeat: repeat });
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(ARPPING_PAGE, 'ArpPingItem', parseArpPing).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var lastArp = check.length ? check[check.length - 1] : null;
    var seen = !!lastArp && lastArp.interval === interval && lastArp.repeat === repeat && String(lastArp.wan || lastArp.iface || '') === String(wan);
    S.arp = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('arp-msg');
    if (m2) { m2.className = seen ? 'msg ok' : 'msg err'; m2.textContent = seen ? 'Running and verified.' : 'Sent but not visible yet. Reload.'; }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('arp-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onSntpSave() {
  var msg = document.getElementById('sntp-msg');
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  var v = {
    enable: document.getElementById('sntp-enable').checked,
    ntp1: ntpVal(1), ntp2: ntpVal(2), ntp3: val('sntp-ntp3'), ntp4: val('sntp-ntp4'), wan: val('sntp-wan')
  };
  if (![v.ntp1, v.ntp2, v.ntp3, v.ntp4].every(validHost)) { msg.className = 'msg err'; msg.textContent = 'Invalid NTP server format.'; return; }
  if (!v.wan) { msg.className = 'msg err'; msg.textContent = 'Select a WAN for SNTP.'; return; }
  if (!confirm('Save SNTP? A wrong clock corrupts log timestamps and DHCP.')) return;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setSntp(v, false);
    if (!res.ok && (res.code === 'unknown' || String(res.code).indexOf('http-') === 0)) res = await setSntp(v, true);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(SNTP_PAGE, 'stTimeInfo', parseSntp).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = (check.enabled === v.enable) && check.ntp1 === v.ntp1 && check.ntp2 === v.ntp2 && (check.ntp3 || '') === v.ntp3 && (check.ntp4 || '') === v.ntp4 && check.wan === v.wan;
    S.sntp = check;
    snapTab(S.tab); render(); restoreTab(S.tab);
    var m2 = document.getElementById('sntp-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet. Reload.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('sntp-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onVoipRestart() {
  if (!confirm('Restart the VoIP function? Active calls will drop.')) return;
  var msg = document.getElementById('voip-msg');
  msg.className = 'msg'; msg.textContent = 'Sending command…';
  try {
    var res = await restartVoip();
    msg = document.getElementById('voip-msg') || msg;
    if (res.ok) {
      msg.className = 'msg ok'; msg.textContent = 'Command sent. Wait about a minute, then reload.';
    } else if (res.code === '0x1') {
      msg.className = 'msg err'; msg.textContent = 'Rejected by the router (permissions or carrier mode). Try the stock UI.';
    } else {
      msg.className = 'msg err'; msg.textContent = 'Failed (' + res.code + '). Try again.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    msg = document.getElementById('voip-msg') || msg;
    msg.className = 'msg err'; msg.textContent = 'Connection to the router failed.';
  }
}
function copyText(t, msgEl, okMsg) {
  function done(ok) {
    if (!msgEl) return;
    var live = document.getElementById(msgEl.id) || msgEl;
    live.className = ok ? 'msg ok' : 'msg err';
    live.textContent = ok ? (okMsg || 'Copied.') : 'Copy failed. Select manually.';
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t).then(function () { done(true); }, function () { done(fallbackCopy(t)); });
  } else done(fallbackCopy(t));
}
function fallbackCopy(t) {
  try {
    var ta = document.createElement('textarea');
    ta.value = t; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    var ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) { return false; }
}
function onNhCopy() {
  copyText(NH_REPORT, document.getElementById('nh-msg'), 'Template copied. Fill it in and send to support.');
}
async function fetchDebugLogText() {
  var token = '';
  try { token = await pageToken('html/ssmp/debuglog/debuglogview.asp'); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var resp = await fetchT('/html/ssmp/debuglog/debuglogdown.cgi?FileType=debuglog&RequestFile=html/ssmp/debuglog/debuglogview.asp', {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'logtype=opt&x.X_HW_Token=' + encodeURIComponent(token)
  });
  var text = await resp.text();
  if (looksLoggedOut(resp, text)) throw new SessionExpired();
  if (!text || text.length < 200 || /onttoken|hwonttoken|login\.cgi/i.test(text) || !/Manufacturer:|ProductClass:|Debug-Log|\[\d{4}-\d{2}-\d{2}/.test(text)) throw new Error('bad log');
  return text;
}
async function downloadDebugLog() {
  var text = await fetchDebugLogText();
  var blob = new Blob([text], { type: 'text/plain' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'debuglog.txt';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
async function onDebugLog() {
  var msg = document.getElementById('debug-msg');
  msg.className = 'msg'; msg.textContent = 'Downloading…';
  try {
    await downloadDebugLog();
    msg.className = 'msg ok'; msg.textContent = 'debuglog.txt downloaded.';
  } catch (e) {
    if (e && e.expired) return boot(true);
    msg.className = 'msg err'; msg.textContent = 'Download failed. Try again.';
  }
}
var AVAIL_KEY = 'hgconsole-avail';
var NOTIF_KEY = 'hgconsole-notif', lastWanStatus = null;
function availLoad() {
  try {
    var a = JSON.parse(localStorage.getItem(AVAIL_KEY) || '[]');
    if (Array.isArray(a)) S.avail = a.slice(0, 50);
  } catch (e) { S.avail = []; }
}
function availTick(force) {
  try {
    var log = JSON.parse(localStorage.getItem(AVAIL_KEY) || '[]');
    if (!Array.isArray(log)) log = [];
    var last = log[0], nowMs = Date.now();
    if (!force && last && nowMs - last.t < 5 * 60 * 1000) return;
    var w = inet() || S.wan[0];
    var entry = { t: nowMs, wan: w ? w.status : '?', ip: (w && w.addresses[0]) || '', rx: (S.optic && S.optic.rx !== '' ? S.optic.rx : ''), tx: (S.optic && S.optic.tx !== '' ? S.optic.tx : ''), temp: (S.optic && S.optic.temp !== '' ? S.optic.temp : ''), cpu: (S.sys && S.sys.cpu != null) ? S.sys.cpu : null, mem: (S.sys && S.sys.mem != null) ? S.sys.mem : null, up: (S.sys && S.sys.uptime != null) ? S.sys.uptime : null };
    if (last && last.up != null && entry.up != null && entry.up < last.up - 120) entry.reboot = 1;
    if (last && last.ip && entry.ip && last.ip !== entry.ip) entry.ipchg = 1;
    if (notifOn() && last && entry.rx !== '' && last.rx !== '') { var rr = parseFloat(entry.rx); if (!isNaN(rr) && rr < -28 && parseFloat(last.rx) >= -28) fireNotif('Weak optical signal', 'RX ' + entry.rx + ' dBm, below -28.'); }
    log.unshift(entry);
    S.avail = log.slice(0, 50);
    localStorage.setItem(AVAIL_KEY, JSON.stringify(S.avail));
  } catch (e) {}
}
function availSectionHtml() {
  if (!S.avail || !S.avail.length) return '';
  function fmtT(t) {
    var d = new Date(t);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getDate()) + '/' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  var rows = S.avail.slice(0, 10).map(function (e) {
    var note = (e.reboot ? 'Restart' : '') + (e.reboot && e.ipchg ? ', ' : '') + (e.ipchg ? 'IP changed' : '');
    return '<tr><td data-h="Time" class="mono">' + fmtT(e.t) + '</td>' +
      '<td data-h="WAN"><span class="pill ' + (e.wan === 'Connected' ? 'on' : (e.wan === 'Disconnected' ? 'bad' : '')) + '">' + esc(e.wan) + '</span></td>' +
      '<td data-h="IP" class="mono">' + esc(e.ip || '-') + '</td>' +
      '<td data-h="RX" class="mono">' + esc(e.rx === '' ? '-' : e.rx) + '</td>' +
      '<td data-h="Note">' + esc(note || '-') + '</td></tr>';
  }).join('');
  var reboots = S.avail.filter(function (e) { return e.reboot; }).length;
  return '<h2 class="sec"><span class="n">02</span> Availability (' + S.avail.length + ' record' + (S.avail.length === 1 ? '' : 's') + (reboots ? ', ' + reboots + ' restart' + (reboots === 1 ? '' : 's') : '') + ')</h2>' +
    '<div class="panel"><div style="overflow-x:auto"><table class="grid"><thead><tr><th>Time</th><th>WAN</th><th>IP</th><th>RX</th><th>Note</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="dim" style="font-size:12px">Recorded when the console opens (at most every 5 minutes). Gaps mean the browser was closed, not an outage.</p></div>';
}
function sparkline(vals, opt) {
  opt = opt || {};
  var w = opt.w || 160, h = opt.h || 36, pad = 3;
  var nums = vals.filter(function (v) { return typeof v === 'number' && !isNaN(v); });
  if (nums.length < 2) return '<span class="dim" style="font-size:12px">Not enough data</span>';
  var min = Math.min.apply(null, nums), max = Math.max.apply(null, nums), range = (max - min) || 1, n = vals.length, pts = [];
  for (var i = 0; i < n; i++) {
    var v = vals[i];
    if (typeof v !== 'number' || isNaN(v)) continue;
    var x = pad + (n === 1 ? 0 : (i / (n - 1)) * (w - 2 * pad));
    var y = h - pad - ((v - min) / range) * (h - 2 * pad);
    pts.push(x.toFixed(1) + ',' + y.toFixed(1));
  }
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" style="display:block;max-width:100%">' +
    '<polyline fill="none" stroke="' + (opt.color || 'var(--acc)') + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + pts.join(' ') + '"/></svg>';
}
function securityScore(findings) {
  var s = 100, i;
  findings = findings || [];
  for (i = 0; i < findings.length; i++) {
    if (findings[i].sev === 'high') s -= 25;
    else if (findings[i].sev === 'mid') s -= 10;
  }
  if (s < 0) s = 0;
  return { score: s, grade: s >= 85 ? 'Secure' : s >= 60 ? 'Needs attention' : 'At risk', cls: s >= 85 ? 'on' : s >= 60 ? 'warn' : 'bad' };
}
function logTimeline(text) {
  var out = [], lines = String(text || '').split('\n'), lastO = '';
  lines.forEach(function (l) {
    var ts = (l.match(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/) || [])[0] || l.slice(0, 19);
    function add(kind, ev) { out.push({ t: ts, kind: kind, ev: ev }); }
    var om = /ONUID\(\d+\): (O\d)/.exec(l);
    if (om && om[1] !== lastO) { lastO = om[1]; add(om[1] === 'O5' ? 'ok' : 'warn', 'PON ' + om[1] + (om[1] === 'O5' ? ' (registered to OLT)' : '')); }
    if (l.indexOf('link status changed to Down') >= 0) { var p1 = /Port (\d+)/.exec(l); add('bad', 'LAN' + (p1 ? p1[1] : '') + ' disconnected'); }
    else if (l.indexOf('link status changed to Up') >= 0) { var p2 = /Port (\d+)/.exec(l); add('ok', 'LAN' + (p2 ? p2[1] : '') + ' connected'); }
    if (/ppp[a-z]*.{0,30}(up|connect)/i.test(l) && !/down|disconnect/i.test(l)) add('ok', 'PPPoE up');
    else if (/ppp[a-z]*.{0,30}(down|disconnect)/i.test(l)) add('bad', 'PPPoE down');
    if (l.indexOf('[dhcpc]receive Ack') >= 0) { var ipm = l.match(/clientip\[([^\]]+)\]/); add('ok', 'DHCP IP ' + (ipm ? ipm[1] : '')); }
  });
  var ded = [];
  out.forEach(function (e) { var p = ded[ded.length - 1]; if (!p || p.ev !== e.ev) ded.push(e); });
  return ded.slice(-40);
}
function diagReportText() {
  var w = inet() || S.wan[0], o = S.optic, L = [];
  L.push('HG8245H5 DIAGNOSTIC REPORT');
  L.push('Created: ' + new Date().toLocaleString() + ' | Console v' + CONSOLE_VER);
  L.push('');
  L.push('INTERNET');
  L.push('  WAN status : ' + (w ? w.status : '-') + (w && w.addresses[0] ? ' (' + w.addresses[0] + ')' : ''));
  if (S.pubip) L.push('  Public IP  : ' + S.pubip.ip + (S.pubip.org ? ' ' + S.pubip.org : ''));
  L.push('  Uptime     : ' + (S.sys ? fmtUptime(S.sys.uptime) : '-'));
  if (S.wanStats) L.push('  Traffic    : down ' + fmtBytes(S.wanStats.down) + ', up ' + fmtBytes(S.wanStats.up));
  L.push('');
  L.push('OPTICS (fiber)');
  L.push('  RX / TX    : ' + (o ? (o.rx || '-') + ' / ' + (o.tx || '-') + ' dBm' : '-'));
  L.push('  Temp / Bias: ' + (o ? (o.temp || '-') + ' C / ' + (o.bias || '-') + ' mA' : '-'));
  L.push('  Status     : ' + (o ? (o.status || '-') + (o.los !== '' ? ' (LOS ' + o.los + ')' : '') : '-'));
  L.push('');
  L.push('DEVICES    : ' + S.devices.filter(function (d) { return d.online; }).length + ' online of ' + S.devices.length);
  if (S.sys) L.push('CPU / MEM  : ' + (S.sys.cpu == null ? '-' : S.sys.cpu + '%') + ' / ' + (S.sys.mem == null ? '-' : S.sys.mem + '%'));
  var reb = (S.avail || []).filter(function (e) { return e.reboot; }).length;
  L.push('HISTORY    : ' + (S.avail || []).length + ' console records, ' + reb + ' restarts detected');
  L.push('');
  L.push('Device: HG8245H5 firmware ' + (S.sys && S.sys.fw ? S.sys.fw : 'V5R019C00S105') + ', SN …' + String(S.sys && S.sys.serial ? S.sys.serial : '-').slice(-4));
  return L.join('\n');
}
function opticTrendHtml() {
  var av = (S.avail || []).slice(0, 30).reverse();
  var rxv = av.map(function (e) { var n = parseFloat(e.rx); return isNaN(n) ? null : n; });
  var has = rxv.filter(function (v) { return v != null; });
  var cur = S.optic && S.optic.rx !== '' ? parseFloat(S.optic.rx) : (has.length ? has[has.length - 1] : null);
  var warn = '';
  if (cur != null && !isNaN(cur)) {
    if (cur < -28) warn = '<div class="warnbox" style="border-color:var(--badline);color:var(--bad)">RX ' + cur + ' dBm, too weak. Contact your ISP; the fiber or a splitter may be faulty.</div>';
    else if (cur < -25) warn = '<div class="warnbox">RX ' + cur + ' dBm is getting weak. Monitor it and check the fiber connector on the ONT.</div>';
  }
  var spark = has.length >= 2 ? '<div style="margin:8px 0">' + sparkline(rxv, { color: 'var(--acc)' }) +
    '<span class="dim" style="font-size:12px">RX ' + Math.min.apply(null, has) + ' to ' + Math.max.apply(null, has) + ' dBm, ' + has.length + ' points</span></div>' : '';
  return warn + spark;
}
function cpuMemHtml() {
  var av = (S.avail || []).slice(0, 30).reverse();
  var cpu = av.map(function (e) { return typeof e.cpu === 'number' ? e.cpu : null; });
  var mem = av.map(function (e) { return typeof e.mem === 'number' ? e.mem : null; });
  var hc = cpu.filter(function (v) { return v != null; }), hm = mem.filter(function (v) { return v != null; });
  if (hc.length < 2 && hm.length < 2) return '';
  var out = '<div class="formline" style="gap:22px;margin-top:4px">';
  if (hc.length >= 2) out += '<div><div class="dim" style="font-size:12px;margin-bottom:2px">CPU recent</div>' + sparkline(cpu, { color: 'var(--acc)', w: 150 }) + '</div>';
  if (hm.length >= 2) out += '<div><div class="dim" style="font-size:12px;margin-bottom:2px">Memory recent</div>' + sparkline(mem, { color: 'var(--warn)', w: 150 }) + '</div>';
  return out + '</div>';
}
function snapshotObj() {
  var online = S.devices.filter(function (d) { return d.online; }).length;
  return { console: CONSOLE_VER, at: new Date().toISOString(),
    wan: S.wan.map(function (w) { return { service: w.service, status: w.status, ip: w.addresses[0] || '', name: w.name }; }),
    sys: S.sys ? { model: S.sys.model, fw: S.sys.fw, uptime: S.sys.uptime, cpu: S.sys.cpu, mem: S.sys.mem } : null,
    optic: S.optic ? { status: S.optic.status, rx: S.optic.rx, tx: S.optic.tx, temp: S.optic.temp } : null,
    eth: S.eth.map(function (p) { return { port: p.port, link: p.link, speed: p.speed }; }),
    wifi: S.radios.map(function (r) { return { ssid: r.ssid, band: r.band, enabled: r.enabled }; }),
    devices: { total: S.devices.length, online: online },
    voip: S.voip.map(function (v) { return { no: v.no, status: v.status, call: v.call }; }),
    sntp: S.sntp ? { enabled: S.sntp.enabled, ntp1: S.sntp.ntp1, ntp2: S.sntp.ntp2 } : null,
    dns: S.dns, ddns: S.ddns.map(function (e) { return { name: e.name, provider: e.provider, status: e.status }; }),
    ontReg: S.ontReg, repeater: S.repeater ? !!S.repeater.on : null,
    pubip: S.pubip, avail: (S.avail || []).slice(0, 10)
  };
}
function onSnapDl() {
  var msg = document.getElementById('snap-msg');
  try {
    var blob = new Blob([JSON.stringify(snapshotObj(), null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'hg8245h5-snapshot.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    if (msg) { msg.className = 'msg ok'; msg.textContent = 'Snapshot downloaded (no passwords).'; }
  } catch (e) {
    if (msg) { msg.className = 'msg err'; msg.textContent = 'Failed to create snapshot.'; }
  }
}
function onSnapCopy() {
  copyText(JSON.stringify(snapshotObj()), document.getElementById('snap-msg'), 'Snapshot copied. Paste it into your report.');
}
function onDiagReport() {
  var msg = document.getElementById('snap-msg');
  var txt = diagReportText();
  try { dlTextFile('hg8245h5-report.txt', txt, 'text/plain'); } catch (e) {}
  copyText(txt, msg, 'Report copied and downloaded. Send it to your ISP.');
}
var HIST_KEY = 'hgconsole-speedhist';
function histLoad() {
  try {
    var a = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    if (Array.isArray(a)) S.speedHist = a.filter(function (h) { return h && typeof h === 'object'; }).map(function (h) {
      function num(v) { return (typeof v === 'number' && isFinite(v)) ? v : null; }
      return { at: typeof h.at === 'string' ? h.at : '', down: num(h.down), up: num(h.up), net: num(h.net) };
    }).slice(0, 20);
  } catch (e) { S.speedHist = []; }
}
function histSave(r) {
  if (r.down == null && r.up == null && r.net == null) return;
  S.speedHist.unshift({ at: r.at, down: r.down == null ? null : +r.down.toFixed(1), up: r.up == null ? null : +r.up.toFixed(1), net: r.net == null ? null : Math.round(r.net) });
  S.speedHist = S.speedHist.slice(0, 20);
  try { localStorage.setItem(HIST_KEY, JSON.stringify(S.speedHist)); } catch (e) {}
}
function histHtml() {
  if (!S.speedHist.length) return '';
  var rows = S.speedHist.slice(0, 10).map(function (h) {
    return '<tr><td data-h="Time" class="mono">' + esc(h.at) + '</td><td data-h="Download" class="mono">' + (h.down == null ? '-' : h.down) + '</td><td data-h="Upload" class="mono">' + (h.up == null ? '-' : h.up) + '</td><td data-h="Ping" class="mono">' + (h.net == null ? '-' : h.net) + '</td></tr>';
  }).join('');
  var ds = S.speedHist.filter(function (h) { return h.down != null; }).map(function (h) { return h.down; });
  var avg = ds.length ? (ds.reduce(function (a, b) { return a + b; }, 0) / ds.length).toFixed(1) : '-';
  return '<h3 style="font-size:14px;margin:14px 0 6px">History (' + S.speedHist.length + ', avg download ' + avg + ' Mbps)</h3>' +
    '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Time</th><th>Download</th><th>Upload</th><th>Ping</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
}
async function onLogAnalyze() {
  var msg = document.getElementById('debug-msg');
  var box = document.getElementById('log-analysis');
  try {
    if (!S.dbglog) {
      if (msg) { msg.className = 'msg'; msg.textContent = 'Loading…'; }
      S.dbglog = await fetchDebugLogText();
      var pre = document.getElementById('dbg-pre');
      if (pre) pre.style.display = '';
      dbgRender();
    }
    if (box) box.innerHTML = logAnalyzeHtml(S.dbglog);
    if (msg) { msg.className = 'msg ok'; msg.textContent = 'Analysis done.'; }
  } catch (e) {
    if (e && e.expired) return boot(true);
    if (msg) { msg.className = 'msg err'; msg.textContent = 'Load failed. Try again.'; }
  }
}
function logAnalyzeHtml(text) {
  var lines = String(text || '').split('\n');
  var downs = [], ups = 0, ploams = [], acks = [], reis = 0, errs = [];
  var ports = {};
  lines.forEach(function (l) {
    if (l.indexOf('link status changed to Down') >= 0) {
      downs.push(l.slice(0, 19));
      var pm = /Port (\d+)/.exec(l);
      if (pm) ports[pm[1]] = (ports[pm[1]] || 0) + 1;
    }
    else if (l.indexOf('link status changed to Up') >= 0) ups++;
    else if (l.indexOf('[dhcpc]receive Ack') >= 0) acks.push(l);
    var om = /ONUID\(\d+\): (O[0-9])/.exec(l);
    if (om) ploams.push(l.slice(0, 19) + ' → ' + om[1]);
    if (l.indexOf('Remote_Error_Indication') >= 0) reis++;
    if (/error|fail/i.test(l) && l.indexOf('Remote_Error_Indication') < 0) errs.push(l);
  });
  var portStr = Object.keys(ports).map(function (p) { return 'port ' + p + ' ' + ports[p] + 'x'; }).join(', ');
  var lastAck = '';
  if (acks.length) {
    var m = /clientip\[([^\]]+)\].*dns1\[([^\]]+)\], dns2\[([^\]]+)\]/.exec(acks[acks.length - 1]);
    if (m) lastAck = m[1] + ' · DNS ' + m[2] + ', ' + m[3];
  }
  return '<div class="panel" style="margin-top:14px"><h3 style="margin:0 0 2px;font-size:16px">Analysis result</h3>' + kvHtml([
    ['ETH Down', downs.length + 'x' + (portStr ? ' (' + portStr + ')' : '') + (downs.length ? ', last ' + downs[downs.length - 1] : '')],
    ['ETH Up', ups + 'x'],
    ['PLOAM last', ploams.length ? ploams[ploams.length - 1] : '-'],
    ['DHCP renew', acks.length + 'x' + (lastAck ? ' · ' + lastAck : '')],
    ['Remote error indication', reis + 'x'],
    ['Error lines', errs.length + 'x']
  ]) +
  (downs.length > 3 ? '<div class="warnbox">ETH port flapping ' + downs.length + 'x. Check the cable and NIC.</div>' : '') +
  (errs.length ? '<p class="dim" style="font-size:13px">Example error: <span class="mono">' + esc(errs[errs.length - 1].slice(0, 140)) + '</span></p>' : '') + '</div>' + (function () {
    var tl = logTimeline(text);
    if (!tl.length) return '';
    return '<div class="panel" style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:16px">Timeline event' + (tl.length === 1 ? '' : 's') + ' (' + tl.length + ')</h3>' +
      tl.slice().reverse().map(function (ev) {
        return '<div class="checkrow"><span class="dot ' + ev.kind + '"></span><div style="flex:1"><b>' + esc(ev.ev) + '</b></div><span class="mono dim" style="font-size:12px;white-space:nowrap">' + esc(ev.t) + '</span></div>';
      }).join('') + '</div>';
  })();
}
async function onDebugView() {
  var msg = document.getElementById('debug-msg');
  if (S.dbglog) { dbgRender(); return; }
  msg.className = 'msg'; msg.textContent = 'Loading…';
  try {
    S.dbglog = await fetchDebugLogText();
    var pre = document.getElementById('dbg-pre');
    if (pre) pre.style.display = '';
    dbgRender();
  } catch (e) {
    if (e && e.expired) return boot(true);
    msg.className = 'msg err'; msg.textContent = 'Load failed. Try again.';
  }
}
function dbgRender() {
  var pre = document.getElementById('dbg-pre');
  if (!pre || !S.dbglog) return;
  pre.style.display = '';
  var q = ((document.getElementById('dbg-q') || {}).value || '').toLowerCase();
  var lines = S.dbglog.split('\n');
  var shown = q ? lines.filter(function (l) { return l.toLowerCase().indexOf(q) >= 0; }) : lines.slice(-300);
  var total = shown.length;
  if (shown.length > 500) shown = shown.slice(-500);
  pre.textContent = shown.join('\n') || '(empty)';
  var msg = document.getElementById('debug-msg');
  if (msg) { msg.className = 'msg ok'; msg.textContent = total + ' lines shown of ' + lines.length + '.'; }
}
var LAB_PATHS = [
  'html/bbsp/upnp/upnp.asp', 'CustomApp/mainpage.asp',
  'html/ssmp/debuglog/debuglogview.asp', 'html/ssmp/userlog/userlogview.asp', 'html/ssmp/userlog/userlog.asp',
  'html/bbsp/userlog/userlog.asp', 'html/ssmp/firewalllog/firewalllogview.asp', 'html/bbsp/firewalllog/firewalllog.asp',
  'html/ssmp/maintenance/maintenance.asp', 'html/bbsp/maintenance/maintenance.asp', 'html/bbsp/maintenance/maintain.asp',
  'html/bbsp/diagnose/diagnose.asp', 'html/ssmp/diagnose/diagnose.asp', 'html/bbsp/ping/ping.asp',
  'html/amp/usbhost/usbhost.asp', 'html/bbsp/usb/usb.asp', 'html/ssmp/usb/usb.asp', 'html/amp/usb/usb.asp',
  'html/bbsp/voice/voipbasic.asp', 'html/bbsp/voice/voicebasic.asp', 'html/amp/voice/voice.asp', 'html/voip/config/voipbasic.asp',
  'html/bbsp/sntp/sntp.asp', 'html/ssmp/time/time.asp', 'html/bbsp/time/time.asp', 'html/amp/time/time.asp',
  'html/ssmp/indicator/indicator.asp', 'html/bbsp/indicator/indicator.asp', 'html/ssmp/led/led.asp',
  'html/amp/wlanbasic/wlanwps.asp', 'html/amp/wlanwps/wlanwps.asp', 'html/bbsp/wlan/wlanwps.asp',
  'html/ssmp/acl/acl.asp', 'html/bbsp/security/acl.asp', 'html/ssmp/security/acl.asp',
  'html/ssmp/accoutcfg/ontmngt.asp', 'html/ssmp/faultcollect/faultcollect.asp', 'html/bbsp/remotemirror/remotemirror.asp',
  'html/bbsp/speedtest/speedtest.asp', 'html/ssmp/speedtest/speedtest.asp',
  'html/bbsp/arp/arp.asp', 'html/bbsp/arpping/arpping.asp',
  'html/bbsp/media/media.asp', 'html/bbsp/mediaserver/mediaserver.asp',
  'html/bbsp/tr069/tr069.asp', 'html/bbsp/dnsconfiguration/dnsconfig.asp',
  'html/ssmp/log/log.asp', 'html/bbsp/log/log.asp', 'html/amp/log/log.asp',
  'html/bbsp/sntp/sntpcfg.asp', 'html/ssmp/sntp/sntp.asp', 'html/bbsp/ntp/ntp.asp', 'html/ssmp/time/sntp.asp',
  'html/bbsp/usb/usbdevice.asp', 'html/amp/usb/usbdevice.asp', 'html/bbsp/storage/storage.asp',
  'html/bbsp/wlan/wlanwpsconfig.asp', 'html/amp/wlanbasic/wlanwpsconfig.asp',
  'html/bbsp/firewall/acl.asp', 'html/ssmp/firewall/acl.asp', 'html/bbsp/acl/aclconfig.asp',
  'html/ssmp/maintain/maintain.asp', 'html/bbsp/maintain/maintain.asp',
  'html/bbsp/diagnosis/diagnosis.asp', 'html/ssmp/diagnosis/diagnosis.asp',
  'html/bbsp/voip/voip.asp', 'html/amp/voip/voip.asp', 'html/bbsp/voice/voice.asp',
  'html/bbsp/ddns/ddnsconfig.asp'
];
function labClassify(text) {
  var t = text || '';
  if (t.length < 200) return { st: 'empty', label: 'empty', info: '' };
  var ctors = {}, re = /new ([A-Za-z0-9_]+)\(/g, m;
  while ((m = re.exec(t))) ctors[m[1]] = 1;
  var names = Object.keys(ctors);
  var kws = [];
  ['wps', 'telnet', 'ssh', 'usb', 'syslog', 'sntp', 'ntp', 'indicator', 'led', 'acl', 'ping', 'mirror', 'fault', 'voip', 'sip'].forEach(function (k) {
    if (t.toLowerCase().indexOf(k) >= 0) kws.push(k);
  });
  if (names.length) return { st: 'data', label: 'data', info: names.slice(0, 5).join(', ') + (names.length > 5 ? ' +' + (names.length - 5) : '') };
  if (/var [A-Za-z0-9_]+ *=/.test(t)) return { st: 'vars', label: 'variables', info: kws.slice(0, 4).join(', ') };
  if (kws.length) return { st: 'page', label: 'page', info: kws.slice(0, 4).join(', ') };
  return { st: 'page', label: 'page', info: 'html' };
}
function labRowsHtml() {
  if (!S.lab.length) return '';
  return S.lab.map(function (r, i) {
    var cls = (r.st === 'data' || r.st === 'vars') ? 'on' : (r.st === 'empty' ? 'off' : (r.st === 'error' ? 'bad' : 'warn'));
    return '<tr><td data-h="Path" class="mono" style="word-break:break-all">' + esc(r.path) + '</td>' +
      '<td data-h="Status"><span class="pill ' + cls + '">' + esc(r.label) + '</span></td>' +
      '<td data-h="Bytes" class="mono">' + r.bytes + '</td>' +
      '<td data-h="Info" class="mono">' + esc(r.info || '-') + '</td>' +
      '<td data-h=""><button class="btn small" data-labprev="' + i + '">View</button> <button class="btn small" data-labdump="' + i + '">Dump</button></td></tr>' +
      '<tr id="labprev-' + i + '" style="display:none"><td colspan="5"><div class="toolbar"><button class="btn small" data-labcopy2="' + i + '">Copy content</button></div><pre id="labpre-' + i + '" class="mono" style="white-space:pre-wrap;max-height:240px;overflow:auto">' + esc(r.sample || '') + '</pre></td></tr>';
  }).join('');
}
function labDump(sample) {
  var t = sample || '';
  var names = {}, re = /new ([A-Za-z0-9_]+)\(/g, m;
  while ((m = re.exec(t))) names[m[1]] = 1;
  var keys = Object.keys(names);
  if (!keys.length) return 'No new X() constructor in the sample.';
  var out = [];
  keys.slice(0, 12).forEach(function (nm) {
    var all = extractCalls(t, nm), calls = all.slice(0, 2);
    out.push('### ' + nm + ' (' + all.length + ' occurrences, showing ' + calls.length + ')');
    calls.forEach(function (body, ci) {
      out.push('[' + ci + ']');
      splitJsArgs(body).map(cleanArg).forEach(function (v, ai) {
        var s = String(v);
        if (/\$[12]/.test(s) || /(pass|psk|key|token|secret)/i.test(s)) s = '[redacted]';
        if (s.length > 120) s = s.slice(0, 120) + '…(' + s.length + ')';
        out.push('  a[' + ai + '] = ' + s);
      });
    });
  });
  return out.join('\n').replace(/\b[0-9a-fA-F]{64}\b/g, '[hash]');
}
function bindLabPrev(root) {
  function once(sel, fn) {
    Array.prototype.forEach.call((root || document).querySelectorAll(sel), function (b) {
      if (b.__bound) return;
      b.__bound = 1;
      b.addEventListener('click', function () { fn(b); });
    });
  }
  once('[data-labprev]', function (b) {
    var i = +b.getAttribute('data-labprev');
    var pre = document.getElementById('labpre-' + i);
    if (pre && S.lab[i]) pre.textContent = S.lab[i].sample || '';
    var row = document.getElementById('labprev-' + i);
    if (row) row.style.display = row.style.display === 'none' ? '' : 'none';
  });
  once('[data-labdump]', function (b) {
    var i = +b.getAttribute('data-labdump');
    if (!S.lab[i]) return;
    var dump = S.lab[i].dump || labDump(S.lab[i].sample);
    var pre = document.getElementById('labpre-' + i);
    if (pre) pre.textContent = dump;
    var row = document.getElementById('labprev-' + i);
    if (row) row.style.display = '';
    var lm = document.getElementById('lab-msg');
    if (lm) { lm.className = 'msg'; lm.textContent = 'Dump shown (credentials redacted). Use Copy content if needed.'; }
  });
  once('[data-labcopy2]', function (b) {
    var pre = document.getElementById('labpre-' + b.getAttribute('data-labcopy2'));
    if (pre) copyText(pre.textContent, document.getElementById('lab-msg'), 'Content copied.');
  });
}
async function onLabRun() {
  if (S.labRunning) return;
  S.labRunning = true;
  S.labGen = (S.labGen || 0) + 1;
  var myGen = S.labGen;
  S.lab = [];
  var btn = document.getElementById('lab-run');
  if (btn) btn.disabled = true;
  var msg = document.getElementById('lab-msg');
  var tb = document.getElementById('lab-rows');
  if (tb) tb.innerHTML = '';
  try {
    for (var i = 0; i < LAB_PATHS.length; i++) {
      if (S.labGen !== myGen) break;
      if (msg) { msg.className = 'msg'; msg.textContent = 'Scanning ' + (i + 1) + '/' + LAB_PATHS.length + '…'; }
      try {
        var t = await fetchSmart(LAB_PATHS[i]);
        var c = labClassify(t);
        S.lab.push({ path: LAB_PATHS[i], st: c.st, label: c.label, bytes: t.length, info: c.info, sample: t.slice(0, 2000), dump: labDump(t) });
      } catch (e) {
        if (e && e.expired) {
          if (msg) { msg.className = 'msg err'; msg.textContent = 'Session expired mid-scan. Sign in again and retry.'; }
          return boot(true);
        }
        S.lab.push({ path: LAB_PATHS[i], st: 'error', label: 'failed', bytes: 0, info: '', sample: '' });
      }
      var live = document.getElementById('lab-rows');
      if (live) { live.innerHTML = labRowsHtml(); bindLabPrev(live); }
      if (!document.getElementById('lab-run')) break;
      await sleep(400);
    }
    if (msg) {
      var n = S.lab.filter(function (r) { return r.st === 'data' || r.st === 'vars'; }).length;
      msg.className = 'msg ok'; msg.textContent = 'Done. ' + n + ' of ' + LAB_PATHS.length + ' pages have data.';
    }
  } finally {
    S.labRunning = false;
    var b2 = document.getElementById('lab-run');
    if (b2) b2.disabled = false;
  }
}
function onLabCopy() {
  var msg = document.getElementById('lab-msg');
  if (!S.lab.length) {
    if (msg) { msg.className = 'msg err'; msg.textContent = 'No results yet. Run a scan first.'; }
    return;
  }
  copyText(S.lab.map(function (r) { return r.path + ' | ' + r.label + ' | ' + r.bytes + ' | ' + (r.info || '-'); }).join('\n'), msg, S.lab.length + ' lines copied. Paste it into your report.');
}
async function onStaQuery() {
  var msg = document.getElementById('sta-msg');
  msg.className = 'msg'; msg.textContent = 'Searching…';
  try {
    var t = await fetchSmart(STA_QUERY_PAGE);
    var list = parseStaList(t);
    S.sta = list;
    S.staAt = now();
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('sta-msg');
    if (m2) {
      m2.className = list.length ? 'msg ok' : 'msg err';
      m2.textContent = list.length ? list.length + ' STA found.' : 'No STA, or the query was rejected.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('sta-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Query failed. Try again.'; }
  }
}
async function onNapQuery() {
  if (!confirm('Scan nearby APs? STA connections may drop briefly.')) return;
  var msg = document.getElementById('nap-msg');
  msg.className = 'msg'; msg.textContent = 'Scanning…';
  try {
    try {
      var radar = await fetchSmart(RADAR_PAGE);
      var mode = jsVar(radar, 'WlanWorkMode');
      if (mode === '1' || mode === '2' || mode === '3') {
        msg.className = 'msg err'; msg.textContent = 'Radio busy (radar/scan). Try again later.';
        return;
      }
    } catch (e) { if (e && e.expired) throw e; }
    var t = await fetchSmart(NAP_QUERY_PAGE);
    var list = parseNapList(t);
    S.nap = list;
    S.napAt = now();
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('nap-msg');
    if (m2) {
      m2.className = list.length ? 'msg ok' : 'msg err';
      m2.textContent = list.length ? list.length + ' AP found.' : 'No AP, or the query was rejected.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('nap-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Scan failed. Try again.'; }
  }
}
async function onStaLog() {
  var msg = document.getElementById('nap-msg');
  msg.className = 'msg'; msg.textContent = 'Downloading…';
  try {
    await downloadStaLog();
    msg.className = 'msg ok'; msg.textContent = 'staevent.log downloaded.';
  } catch (e) {
    if (e && e.expired) return boot(true);
    msg.className = 'msg err'; msg.textContent = 'Download failed. Try again.';
  }
}
async function onTopoQuery() {
  var msg = document.getElementById('topo-msg');
  msg.className = 'msg'; msg.textContent = 'Loading…';
  try {
    var t = await fetchSmart(TOPO_PAGE);
    var list = parseTopo(t);
    S.topo = list;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('topo-msg');
    if (m2) {
      m2.className = list.length ? 'msg ok' : 'msg';
      m2.textContent = list.length ? list.length + ' topology nodes.' : 'No topology (main ONT only).';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('topo-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Load failed. Try again.'; }
  }
}
async function doSetDns(dns1, dns2) {
  var msg = document.getElementById('dns-msg');
  if (!validIp(dns1) || (dns2 && !validIp(dns2))) {
    msg.className = 'msg err'; msg.textContent = 'Invalid DNS format.'; return;
  }
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setDns(dns1, dns2);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DHCPSRV_FULL_PAGE, 'dhcpmainst', parseDhcpServer).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.dns1 === dns1 && (check.dns2 || '') === (dns2 || '');
    S.dhcpSrvFull = check; S.dns = [check.dns1, check.dns2];
    snapTab(S.tab); render(); restoreTab(S.tab);
    var m2 = document.getElementById('dns-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'DNS active. Renew DHCP on the device (toggle WiFi).' : 'Router replied OK but not visible yet. Reload.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('dns-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onDnsPreset(i) {
  var p = DNS_PRESETS[i];
  await doSetDns(p[1], p[2]);
}
async function onDnsCustom() {
  var a = document.getElementById('dns1'), b = document.getElementById('dns2');
  await doSetDns((a.value || '').trim(), (b.value || '').trim());
}
async function onDnsRestore() {
  var msg = document.getElementById('dns-msg');
  var orig = loadJSON(DNS_ORIG_KEY, null);
  if (!orig || !orig[0]) {
    msg.className = 'msg err'; msg.textContent = 'No ISP default recorded yet. It saves automatically when this tab opens with original DNS.';
    return;
  }
  await doSetDns(orig[0], orig[1] || '');
}
async function onDhcpSrvSave() {
  var msg = document.getElementById('dhcpsrv-msg');
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  var v = {
    enable: document.getElementById('dhcp-enable').checked,
    gw: val('dhcp-gw'), mask: val('dhcp-mask'), start: val('dhcp-start'),
    end: val('dhcp-end'), lease: val('dhcp-lease'),
    dns1: S.dhcpSrvFull ? S.dhcpSrvFull.dns1 : '', dns2: S.dhcpSrvFull ? S.dhcpSrvFull.dns2 : ''
  };
  if (!validIp(v.gw) || !validIp(v.mask) || !validIp(v.start) || !validIp(v.end)) {
    msg.className = 'msg err'; msg.textContent = 'Invalid IP format.'; return;
  }
  if (!/^\d+$/.test(v.lease) || +v.lease < 60 || +v.lease > 9999999) {
    msg.className = 'msg err'; msg.textContent = 'Lease must be 60 to 9999999 seconds.'; return;
  }
  var freshDhcp = null;
  try {
    freshDhcp = await verifyRead(DHCPSRV_FULL_PAGE, 'dhcpmainst', parseDhcpServer).catch(rethrowExpired);
  } catch (e) {
    if (e && e.expired) return boot(true);
    freshDhcp = null;
  }
  if (!freshDhcp) { msg.className = 'msg err'; msg.textContent = 'Could not read the current DHCP config. Reload and try again.'; return; }
  S.dhcpSrvFull = freshDhcp;
  v.dns1 = freshDhcp.dns1; v.dns2 = freshDhcp.dns2;
  if (!confirm('Save DHCP config? A wrong gateway or range makes clients lose their IP.')) return;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setDhcpSrv(v);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DHCPSRV_FULL_PAGE, 'dhcpmainst', parseDhcpServer).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.start === v.start && check.end === v.end && check.gw === v.gw && check.mask === v.mask && String(check.enabled || '') === (v.enable ? '1' : '0') && String(check.lease || '') === String(v.lease) && String(check.dns1 || '') === String(v.dns1) && String(check.dns2 || '') === String(v.dns2);
    S.dhcpSrvFull = check;
    snapTab(S.tab); render(); restoreTab(S.tab);
    var m2 = document.getElementById('dhcpsrv-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('dhcpsrv-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onDnsHostAdd() {
  var ipEl = document.getElementById('host-ip'), nmEl = document.getElementById('host-name');
  var msg = document.getElementById('host-msg');
  var ip = (ipEl.value || '').trim(), name = (nmEl.value || '').trim().toLowerCase();
  if (!validIp(ip)) { msg.className = 'msg err'; msg.textContent = 'Invalid IP format.'; return; }
  if (!/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/.test(name)) { msg.className = 'msg err'; msg.textContent = 'Invalid domain format.'; return; }
  if (S.dnsHosts.length >= 20) { msg.className = 'msg err'; msg.textContent = 'List is full (max 20 entries).'; return; }
  msg.className = 'msg'; msg.textContent = 'Adding…';
  try {
    var res = await addDnsHost(ip, name, DNSHOSTS_PAGE);
    if (!res.ok && res.code === 'http-404') res = await addDnsHost(ip, name, DNSHOSTS_ALT_PAGE);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DNSHOSTS_LIST_PAGE, 'DnsHostsItemClass', parseDnsHosts).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.some(function (e) { return e.name === name && e.ip === ip; });
    S.dnsHosts = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('host-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('host-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onDnsHostDel(domain, btn) {
  if (!confirm('Delete this static DNS entry?')) return;
  btn.disabled = true;
  try {
    var res = await delDnsHost(domain);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DNSHOSTS_LIST_PAGE, 'DnsHostsItemClass', parseDnsHosts, { expectEmpty: true }).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var gone = !check.some(function (e) { return e.domain === domain; });
    S.dnsHosts = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('host-msg');
    if (m2) {
      m2.className = gone ? 'msg ok' : 'msg err';
      m2.textContent = gone ? 'Deleted and verified.' : 'Router replied OK but the entry is still there.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('host-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
function wanForwards() {
  var c = S.wan.filter(function (w) { return w.service === 'INTERNET' && w.status === 'Connected'; })[0];
  if (c && c.domain) return c;
  var i = S.wan.filter(function (w) { return w.service === 'INTERNET'; })[0];
  if (i && i.domain) return i;
  return S.wan.filter(function (w) { return w.domain; })[0] || null;
}
async function onPortAdd() {
  var msg = document.getElementById('pm-msg');
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  var desc = val('pm-desc'), client = val('pm-client');
  var proto = document.getElementById('pm-proto').value;
  var inPort = val('pm-inport'), exPort = val('pm-export');
  if (!desc) { msg.className = 'msg err'; msg.textContent = 'Enter a rule name.'; return; }
  var ipErr = checkLanIp(client);
  if (ipErr) { msg.className = 'msg err'; msg.textContent = ipErr; return; }
  if (!/^\d+$/.test(inPort) || +inPort < 1 || +inPort > 65535 || !/^\d+$/.test(exPort) || +exPort < 1 || +exPort > 65535) {
    msg.className = 'msg err'; msg.textContent = 'Port must be 1 to 65535.'; return;
  }
  var w = wanForwards();
  if (!w) { msg.className = 'msg err'; msg.textContent = 'WAN domain unreadable. Reload the console and try again.'; return; }
  var risky = ['21', '22', '23', '53', '80', '443', '5060'].indexOf(exPort) >= 0;
  if (!confirm((risky ? 'Port ' + exPort + ' is a common service port. ' : '') + 'Open port ' + exPort + ' to ' + client + '?')) return;
  msg.className = 'msg'; msg.textContent = 'Adding…';
  try {
    var res = await addPortMap(w.domain, { desc: desc, client: client, proto: proto, inPort: inPort, exPort: exPort + ':' + exPort });
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(PORTMAP_PAGE, 'stPortMap', parsePortMap).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.some(function (e) {
      if (e.client !== client || e.desc !== desc) return false;
      return (e.ports || []).some(function (q) {
        return String(q.proto || '') === proto && String(q.inPort || '') === inPort && String(q.exPort || '').split(':')[0] === exPort;
      });
    });
    S.portmaps = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('pm-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('pm-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onPortDel(domain, btn) {
  if (!confirm('Delete this port-mapping rule?')) return;
  btn.disabled = true;
  try {
    var res = await delPortMap(domain);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(PORTMAP_PAGE, 'stPortMap', parsePortMap, { expectEmpty: true }).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var gone = !check.some(function (e) { return e.domain === domain; });
    S.portmaps = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('pm-msg');
    if (m2) {
      m2.className = gone ? 'msg ok' : 'msg err';
      m2.textContent = gone ? 'Deleted and verified.' : 'Router replied OK but the entry is still there.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('pm-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onFirewallSet() {
  var msg = document.getElementById('fw-msg');
  var level = document.getElementById('fw-level').value;
  if (!S.firewallFull || !S.firewallFull.tr181) {
    msg.className = 'msg err'; msg.textContent = 'Firewall variant not supported. Change via the stock UI.'; return;
  }
  if (!confirm('Set firewall to ' + level + '?')) return;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setFirewall(level);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(FIREWALL_PAGE, 'FltsecLevel', parseFirewallFull).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.level === level;
    S.firewallFull = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('fw-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('fw-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onWlanAdvSave(band, btn) {
  var msg = document.getElementById('wa-msg-' + band);
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  var autoch = document.getElementById('wa-' + band + '-autoch').checked;
  var vals = {
    channel: autoch ? '0' : val('wa-' + band + '-channel'),
    autoch: autoch, ht20: document.getElementById('wa-' + band + '-ht20').value,
    power: document.getElementById('wa-' + band + '-power').value.replace(' %', ''),
    regdom: val('wa-' + band + '-regdom')
  };
  if (!/^\d+$/.test(vals.channel) || +vals.channel < 0 || +vals.channel > 165) {
    msg.className = 'msg err'; msg.textContent = 'Channel must be 0 to 165.'; return;
  }
  if (!vals.regdom) { msg.className = 'msg err'; msg.textContent = 'Country is required.'; return; }
  var wantBand = band === '2G' ? '2.4G' : '5G';
  var r = S.radios.filter(function (x) { return x.band === wantBand; })[0];
  if (!r) { msg.className = 'msg err'; msg.textContent = 'Radio ' + band + ' not found.'; return; }
  btn.disabled = true;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setWlanAdv(r.domain, band === '2G' ? '1' : '2', vals);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var vc2 = await verifyRead(WLANADV_PAGE + '?' + band, 'stWlanWifi', parseWlanAdv).catch(rethrowExpired);
    var vr2 = vc2 ? vc2.filter(function (x) { return x.domain === r.domain; })[0] || null : null;
    if (vr2) S.wlanAdv[band] = vr2;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('wa-msg-' + band);
    if (m2) {
      var chanOk = !!vr2 && (vals.autoch || String(vr2.channel) === String(vals.channel));
      var seen2 = !!vr2 && chanOk && String(vr2.regdom) === String(vals.regdom) && String(vr2.power) === String(vals.power) && !!vr2.autoch === !!vals.autoch && String(vr2.ht20) === String(vals.ht20);
      m2.className = seen2 ? 'msg ok' : 'msg err';
      m2.textContent = seen2 ? 'Saved and verified. The radio reconnects briefly.' : 'The router replied OK but the values do not match yet. Reload and check.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('wa-msg-' + band);
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onParentalAdd() {
  var msg = document.getElementById('parental-msg');
  var mac = (document.getElementById('parental-mac').value || '').trim().toUpperCase();
  var desc = (document.getElementById('parental-desc').value || '').trim();
  var tpl = document.getElementById('parental-tpl').value;
  if (!validMac(mac)) { msg.className = 'msg err'; msg.textContent = 'Invalid MAC format.'; return; }
  msg.className = 'msg'; msg.textContent = 'Adding…';
  try {
    var res = await addParental(mac, desc, tpl);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(PARENTAL_INFO_PAGE, 'ChildListClass', parseParental).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.rules.some(function (e) { return e.mac === mac.toUpperCase() && String(e.desc || '') === desc && String(e.tpl || '').split('.').pop() === String(tpl).split('.').pop(); });
    S.parental = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('parental-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('parental-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onParentalDel(domain, btn) {
  if (!confirm('Delete this parental rule?')) return;
  btn.disabled = true;
  try {
    var res = await delParental(domain);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(PARENTAL_INFO_PAGE, 'ChildListClass', parseParental, { expectEmpty: true }).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var gone = !check.rules.some(function (e) { return e.domain === domain; });
    S.parental = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('parental-msg');
    if (m2) {
      m2.className = gone ? 'msg ok' : 'msg err';
      m2.textContent = gone ? 'Deleted and verified.' : 'Router replied OK but the entry is still there.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('parental-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onDdnsAdd() {
  var msg = document.getElementById('ddns-msg');
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  var vals = {
    provider: document.getElementById('ddns-provider').value, domain: val('ddns-domain'),
    user: val('ddns-user'), pass: document.getElementById('ddns-pass').value || '', host: val('ddns-host')
  };
  if (!vals.domain || !vals.user || !vals.pass || !vals.host) {
    msg.className = 'msg err'; msg.textContent = 'Domain, user, password, host are required.'; return;
  }
  var wanDomain = document.getElementById('ddns-wan').value;
  if (!wanDomain) { msg.className = 'msg err'; msg.textContent = 'Select a WAN.'; return; }
  if (!confirm('Add DDNS? The password goes to the router inside the URL (firmware limit) and may stay in browser history and router logs.')) return;
  msg.className = 'msg'; msg.textContent = 'Adding…';
  try {
    var res = await addDdns(wanDomain, vals);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DDNS_PAGE, 'stDdns', parseDdns).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.some(function (e) { return e.name === vals.domain && String(e.user || '') === vals.user && String(e.provider || '') === vals.provider && String(e.host || '') === vals.host; });
    S.ddns = check;
    snapTab(S.tab);
    render();
    var pwEl = document.getElementById('ddns-pass');
    if (pwEl) pwEl.value = '';
    var m2 = document.getElementById('ddns-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? 'Saved and verified.' : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('ddns-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function onDdnsDel(domain, btn) {
  if (!confirm('Delete this DDNS entry?')) return;
  btn.disabled = true;
  try {
    var res = await delDdns(domain);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(DDNS_PAGE, 'stDdns', parseDdns, { expectEmpty: true }).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var gone = !check.some(function (e) { return e.domain === domain; });
    S.ddns = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('ddns-msg');
    if (m2) {
      m2.className = gone ? 'msg ok' : 'msg err';
      m2.textContent = gone ? 'Deleted and verified.' : 'Router replied OK but the entry is still there.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    snapTab(S.tab);
    render();
    var m3 = document.getElementById('ddns-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
function onLoidToggle() {
  var b = document.getElementById('loid-eye');
  var msg = document.getElementById('loid-msg');
  if (!S.ontAuth || !S.ontAuth.loid || !b) return;
  if (b.getAttribute('aria-pressed') === 'true') {
    b.setAttribute('aria-pressed', 'false'); b.textContent = 'Show LOID';
    if (msg) { msg.className = 'msg'; msg.textContent = ''; }
  } else {
    b.setAttribute('aria-pressed', 'true'); b.textContent = 'Hide LOID';
    if (msg) { msg.className = 'msg'; msg.textContent = 'LOID: ' + S.ontAuth.loid; }
    setTimeout(function () { var b2 = document.getElementById('loid-eye'); if (b2 && b2.getAttribute('aria-pressed') === 'true') { b2.setAttribute('aria-pressed', 'false'); b2.textContent = 'Show LOID'; var m2 = document.getElementById('loid-msg'); if (m2) { m2.className = 'msg'; m2.textContent = ''; } } }, 15000);
  }
}
async function onUpnpToggle() {
  var msg = document.getElementById('upnp-msg');
  var target = !(S.upnp && (S.upnp.main || S.upnp.slv));
  if (target && !confirm('Turn on UPnP? Apps on the LAN can open ports automatically.')) return;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setUpnp(target);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(UPNP_PAGE, 'enblMainUpnp', parseUpnp).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = check.main === target && check.slv === target;
    S.upnp = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('upnp-msg');
    if (m2) {
      m2.className = seen ? 'msg ok' : 'msg err';
      m2.textContent = seen ? ('UPnP ' + (target ? 'on' : 'off') + ' and verified.') : 'Router replied OK but not visible yet.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('upnp-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
async function setAcl(telnetLan, telnetWifi) {
  var token = '';
  try { token = await pageToken(ACL_PAGE); }
  catch (e) { rethrowExpired(e); }
  if (!token) throw new Error('no token');
  var domain = (S.acl && S.acl.domain) || 'InternetGatewayDevice.X_HW_Security.AclServices';
  var httpWifi = (S.acl && S.acl.httpWifi) ? '1' : '0';
  return cgiWrite('/set.cgi?x=' + encodeURIComponent(domain) + '&RequestFile=' + ACL_PAGE, {
    'x.TELNETLanEnable': telnetLan ? '1' : '0',
    'x.HTTPWifiEnable': httpWifi,
    'x.TELNETWifiEnable': telnetWifi ? '1' : '0',
    'x.X_HW_Token': token
  });
}
function onAccPwSave() {
  var msg = document.getElementById('acc-pw-msg');
  var oldPw = document.getElementById('acc-old').value || '';
  var nw = document.getElementById('acc-new').value || '';
  var nw2 = document.getElementById('acc-new2').value || '';
  if (!oldPw || !nw) { msg.className = 'msg err'; msg.textContent = 'Enter the old and new passwords.'; return; }
  if (nw !== nw2) { msg.className = 'msg err'; msg.textContent = 'New password and confirmation do not match.'; return; }
  if (nw.length < 6) { msg.className = 'msg err'; msg.textContent = 'New password must be at least 6 characters.'; return; }
  if (/[\\/+]/.test(nw)) { msg.className = 'msg err'; msg.textContent = 'Avoid the characters \\ / + (rejected by firmware).'; return; }
  copyText(nw, msg, 'New password valid and copied. The console deliberately does not submit directly: how the firmware encodes the password and the account node are unverified, and a wrong value can lock the router. Open the stock UI below and paste the password there.');
}
async function onAclToggle(which) {
  var msg = document.getElementById('acl-msg');
  if (!S.acl) { msg.className = 'msg err'; msg.textContent = 'Status not read yet.'; return; }
  var target = which === 'lan' ? !S.acl.telnetLan : !S.acl.telnetWifi;
  if (target && !confirm('Turn on Telnet ' + (which === 'lan' ? 'LAN' : 'WiFi') + '? Port 23 opens with the current root password.')) return;
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try {
    var res = await setAcl(which === 'lan' ? target : S.acl.telnetLan, which === 'wifi' ? target : S.acl.telnetWifi);
    if (!res.ok && res.code !== 'unknown') throw new Error(res.code);
    var check = await verifyRead(ACL_PAGE, 'stAclInfo', parseAcl).catch(rethrowExpired);
    if (!check) throw new Error('verify-unreadable');
    var seen = (which === 'lan' ? check.telnetLan : check.telnetWifi) === target;
    S.acl = check;
    snapTab(S.tab);
    render();
    var m2 = document.getElementById('acl-msg');
    if (m2) { m2.className = seen ? 'msg ok' : 'msg err'; m2.textContent = seen ? ('Telnet ' + (which === 'lan' ? 'LAN' : 'WiFi') + ' ' + (target ? 'on' : 'off') + ' and verified.') : 'Router replied OK but not visible yet.'; }
  } catch (e) {
    if (e && e.expired) return boot(true);
    var m3 = document.getElementById('acl-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Failed (' + (e.message || 'network') + '). Try again.'; }
  }
}
function validProfile(p) {
  if (!p || !plainObj(p) || !p.name || !p.at) return false;
  if (p.dns && !(Array.isArray(p.dns) && validIp(p.dns[0] || '') && (!p.dns[1] || validIp(p.dns[1])))) return false;
  if (p.dhcp && !(plainObj(p.dhcp) && validIp(p.dhcp.gw || '') && validIp(p.dhcp.mask || '') && validIp(p.dhcp.start || '') && validIp(p.dhcp.end || '') && /^\d+$/.test(String(p.dhcp.lease || '')) && validIp(p.dhcp.dns1 || (p.dns && p.dns[0]) || '0.0.0.0'))) return false;
  if (p.firewall && !(plainObj(p.firewall) && typeof p.firewall.level === 'string' && p.firewall.level)) return false;
  if (p.upnp && !(plainObj(p.upnp) && typeof p.upnp.on === 'boolean')) return false;
  if (p.wlanAdv) {
    if (!plainObj(p.wlanAdv)) return false;
    var bk = Object.keys(p.wlanAdv);
    for (var bi = 0; bi < bk.length; bi++) {
      var bv = p.wlanAdv[bk[bi]];
      if (!plainObj(bv) || !/^\d+$/.test(String(bv.channel == null ? '' : bv.channel)) || typeof bv.autoch !== 'boolean' || !/^\d+$/.test(String(bv.ht20 == null ? '' : bv.ht20)) || !/^\d+$/.test(String(bv.power == null ? '' : bv.power)) || !bv.regdom) return false;
    }
  }
  return true;
}
async function onProfileSave() {
  var msg = document.getElementById('prof-msg');
  var name = (document.getElementById('profile-name').value || '').trim().slice(0, 40);
  if (!name) { msg.className = 'msg err'; msg.textContent = 'Enter a profile name.'; return; }
  var list = loadJSON(PROFILES_KEY, []);
  if (list.some(function (x) { return x.name === name; })) { msg.className = 'msg err'; msg.textContent = 'Profile "' + name + '" already exists.'; return; }
  list.push(Object.assign({ name: name }, captureSettings()));
  saveJSON(PROFILES_KEY, list);
  var back = loadJSON(PROFILES_KEY, []);
  var saved = back.some(function (x) { return x.name === name; });
  snapTab(S.tab);
  render();
  var m2 = document.getElementById('prof-msg');
  if (m2) { m2.className = saved ? 'msg ok' : 'msg err'; m2.textContent = saved ? 'Profile "' + name + '" saved.' : 'Save failed. Storage is full or blocked.'; }
}
async function onProfileApply(i, btn) {
  var list = loadJSON(PROFILES_KEY, []);
  var p = list[i];
  if (!p) return;
  var msg = document.getElementById('prof-msg');
  if (!validProfile(p)) { msg.className = 'msg err'; msg.textContent = 'Profile "' + p.name + '" is invalid. Delete and re-save it.'; return; }
  if (!confirm('Apply profile "' + p.name + '"? DNS, DHCP, firewall, UPnP, WLAN advanced get overwritten.')) return;
  btn.disabled = true;
  var done = [], fail = [];
  async function step(label, fn) {
    try {
      var r = await fn();
      if (r && r.ok === false) fail.push(label + ' (' + r.code + ')');
      else done.push(label);
    } catch (e) {
      if (e && e.expired) throw e;
      fail.push(label);
    }
  }
  msg.className = 'msg'; msg.textContent = 'Applying…';
  try {
    var dnsSrc = p.dns || (p.dhcp ? [p.dhcp.dns1, p.dhcp.dns2] : null);
    if (dnsSrc && !validIp(dnsSrc[0] || '')) dnsSrc = null;
    if (dnsSrc) await step('DNS', function () { return setDns(dnsSrc[0], dnsSrc[1]); });
    if (p.dhcp) await step('DHCP', function () {
      var d = Object.assign({}, p.dhcp);
      if (dnsSrc) { d.dns1 = dnsSrc[0]; d.dns2 = dnsSrc[1]; }
      return setDhcpSrv(d);
    });
    if (p.firewall) await step('Firewall', function () { return setFirewall(p.firewall.level); });
    if (p.upnp) await step('UPnP', function () { return setUpnp(p.upnp.on); });
    if (p.wlanAdv) {
      var bands = Object.keys(p.wlanAdv);
      for (var b = 0; b < bands.length; b++) {
        var band = bands[b];
        if (band !== '2G' && band !== '5G') { fail.push('WLAN ' + band + ' (unknown band)'); continue; }
        var v = p.wlanAdv[band];
        var want = band === '2G' ? '2.4G' : '5G';
        var r = S.radios.filter(function (x) { return x.band === want; })[0];
        if (!r) { fail.push('WLAN ' + band + ' (radio missing)'); continue; }
        await step('WLAN ' + band, function () {
          return setWlanAdv(r.domain, band === '2G' ? '1' : '2', {
            channel: v.autoch ? '0' : v.channel, autoch: v.autoch, ht20: v.ht20,
            power: v.power, standard: v.standard, regdom: v.regdom
          });
        });
      }
    }
    S.loaded.network = false;
    await loadTab('network');
    var m2 = document.getElementById('prof-msg');
    if (m2) {
      m2.className = fail.length ? 'msg err' : 'msg ok';
      m2.textContent = 'Done. Applied: ' + (done.join(', ') || '-') + (fail.length ? '. Failed: ' + fail.join(', ') : '') + '. Applied steps lack read-back verification.';
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    if (btn) btn.disabled = false;
    var m3 = document.getElementById('prof-msg');
    if (m3) { m3.className = 'msg err'; m3.textContent = 'Stopped: ' + (e.message || 'network') + '.'; }
  }
}
async function onProfileDel(i) {
  var list = loadJSON(PROFILES_KEY, []);
  if (!list[i]) return;
  if (!confirm('Delete profile "' + list[i].name + '"?')) return;
  list.splice(i, 1);
  saveJSON(PROFILES_KEY, list);
  snapTab(S.tab);
  render();
}
function onProfileExport() {
  var msg = document.getElementById('prof-msg');
  var list = loadJSON(PROFILES_KEY, []);
  if (!list.length) { msg.className = 'msg err'; msg.textContent = 'No profiles yet.'; return; }
  var blob = new Blob([JSON.stringify(list)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'hg8245h5-profiles.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  msg.className = 'msg ok'; msg.textContent = list.length + ' profiles exported.';
}
function onProfileImport(ev) {
  var msg = document.getElementById('prof-msg');
  var f = ev.target.files[0];
  if (!f) return;
  if (f.size > 1048576) { msg.className = 'msg err'; msg.textContent = 'Profile file too big (max 1 MB).'; ev.target.value = ''; return; }
  var rd = new FileReader();
  rd.onload = function () {
    try {
      var arr = JSON.parse(rd.result);
      if (!Array.isArray(arr)) throw new Error('bad');
      var ok = arr.filter(validProfile);
      if (!ok.length) throw new Error('bad');
      var list = loadJSON(PROFILES_KEY, []);
      ok.forEach(function (p) {
        if (!list.some(function (x) { return x.name === p.name; })) list.push(p);
      });
      saveJSON(PROFILES_KEY, list);
      var back = loadJSON(PROFILES_KEY, []);
      var savedN = ok.filter(function (p) { return back.some(function (x) { return x.name === p.name; }); }).length;
      snapTab(S.tab);
      render();
      var m2 = document.getElementById('prof-msg');
      if (m2) {
        m2.className = savedN ? 'msg ok' : 'msg err';
        m2.textContent = savedN === ok.length ? ok.length + ' profiles imported.' : 'Saved ' + savedN + ' of ' + ok.length + ' profiles. Storage is full or blocked.';
      }
    } catch (e) {
      msg.className = 'msg err'; msg.textContent = 'File is not a valid profile.';
    }
    ev.target.value = '';
  };
  rd.onerror = function () { msg.className = 'msg err'; msg.textContent = 'Failed to read file. Try again.'; };
  rd.readAsText(f);
}
function dlTextFile(name, text, type) {
  var blob = new Blob([text], { type: type || 'text/plain' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
var CRACK_DEFAULTS = ['admintelecom', 'telecomadmin', 'nE7jA%5m', 'admintelecom123', 'telecomadmin123',
  'admin', 'administrator', 'password', 'password123', 'admin123', 'admin1234', 'adminHW', 'root', 'toor',
  'support', 'Support', 'support123', 'user', 'user123', 'useradmin', 'operator', 'guest', 'guest123',
  '12345678', '123456789', '87654321', '00000000', '11111111', '88888888', '66666666', '1234567890',
  'qwerty123', 'letmein123', 'welcome123', 'changeme123', 'default123',
  'superadmin', 'super123', 'admin@123', 'Admin@123', 'P@ssw0rd', 'Passw0rd', 'password1', 'Admin1234',
  'huawei', 'Huawei', 'huawei123', 'Huawei123', 'HG8245H5', 'hg8245h5', 'ont12345', 'gpon1234'];
var crackJob = null;
function cfgCliHtml() {
  var cli = S.cfgCli || [];
  var rows = cli.length ? cli.map(function (c) {
    var act = (c.pwFound ? '<span class="pill bad mono">' + esc(c.pwFound) + '</span> ' : '') + (c.hex ? '<button class="btn small" data-crackcli="' + esc(c.user) + '">Crack</button> <button class="btn small" data-hccli="' + esc(c.user) + '">Hashcat</button>' : '<span class="dim">Mode ' + esc(c.mode || '?') + '</span>');
    return '<tr><td data-h="Account" class="mono">' + esc(c.user) + '</td><td data-h="Mode" class="mono">' + esc(c.mode || '-') + '</td><td data-h="Action">' + act + '</td></tr>';
  }).join('') : '<tr><td colspan="3">No CLI accounts.</td></tr>';
  var t = S.cfgTelnet;
  var tline = t ? ('Telnet: ' + (t.access === '1' ? 'ACTIVE port ' + (t.port || '23') + ' (try root / adminHW)' : 'off')) : 'Telnet status not read.';
  return '<p class="dim" style="margin:12px 0 6px">CLI accounts (Telnet/serial):</p>' +
    '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Account</th><th>Mode</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="dim" style="font-size:12px">' + esc(tline) + '</p>';
}
function onCrackOpen(cli, user) {
  var list = cli ? S.cfgCli : S.cfgUsers, u = null;
  (list || []).forEach(function (x) { if (x.user === user) u = x; });
  var row = document.getElementById('cfg-crackrow');
  var msg = document.getElementById('cfg-crack-msg');
  if (!u || !u.hex || !row) return;
  S.crackTarget = { user: u.user, salt: u.salt, want: u.hex };
  document.getElementById('cfg-crack-tgt').textContent = 'Target: ' + u.user + (cli ? ' (CLI)' : ' (web)') + ' Salt: ' + u.salt;
  document.getElementById('cfg-crack-hash').textContent = 'Hash: ' + u.hex;
  document.getElementById('cfg-crack-bar').style.width = '0%';
  msg.className = 'msg'; msg.textContent = 'Ready. PBKDF2-SHA256 5000x per candidate, computed locally in the browser.';
  row.style.display = '';
  row.scrollIntoView({ block: 'nearest' });
}
function onCrackStop() { if (crackJob) crackJob.stop = true; }
async function onCrackStart() {
  var t = S.crackTarget;
  var msg = document.getElementById('cfg-crack-msg');
  var bar = document.getElementById('cfg-crack-bar');
  if (!t) { msg.className = 'msg err'; msg.textContent = 'Pick a target first (the Crack button).'; return; }
  if (crackJob) return;
  var cands = [], seen = {};
  if (document.getElementById('cfg-crack-def').checked) cands = cands.concat(CRACK_DEFAULTS);
  document.getElementById('cfg-crack-words').value.split(/\r?\n/).forEach(function (w) { w = w.trim(); if (w) cands.push(w); });
  cands = cands.filter(function (w) { if (seen[w]) return false; seen[w] = 1; return true; });
  if (!cands.length) { msg.className = 'msg err'; msg.textContent = 'The list is empty. Add passwords or keep the built-in list on.'; return; }
  crackJob = { stop: false };
  var t0 = Date.now(), i;
  msg.className = 'msg'; msg.textContent = 'Running…';
  for (i = 0; i < cands.length; i++) {
    if (crackJob.stop || !document.getElementById('cfg-crack-go')) break;
    var hex = '';
    try { hex = pbkdf2Sha256Hex(cands[i], t.salt, 5000, 32); } catch (e) { crackJob = null; msg.className = 'msg err'; msg.textContent = 'Compute failed (' + i + ').'; return; }
    if (hex === t.want) {
      bar.style.width = '100%';
      msg.className = 'msg ok'; msg.textContent = 'Found: ' + cands[i] + ' (account ' + t.user + '). Sign in manually in the stock UI.';
      crackJob = null;
      return;
    }
    if (i % 4 === 3) {
      var el = (Date.now() - t0) / 1000;
      bar.style.width = Math.floor(((i + 1) / cands.length) * 100) + '%';
      msg.textContent = 'Running ' + (i + 1) + '/' + cands.length + ' (' + ((i + 1) / Math.max(el, 0.1)).toFixed(0) + '/sec)…';
      await new Promise(function (r) { setTimeout(r, 0); });
    }
  }
  var done = i, el2 = (Date.now() - t0) / 1000;
  bar.style.width = Math.floor((done / cands.length) * 100) + '%';
  if (crackJob.stop) { msg.className = 'msg'; msg.textContent = 'Stopped at ' + done + '/' + cands.length + '.'; }
  else { msg.className = 'msg err'; msg.textContent = 'Not found in ' + done + ' candidates (' + (done / Math.max(el2, 0.1)).toFixed(0) + '/sec). Add to the list or copy the hashcat line.'; }
  crackJob = null;
}
function hcLineFor(t) {
  var hb = hexToBytes(t.want), bin = '', i;
  for (i = 0; i < hb.length; i++) bin += String.fromCharCode(hb[i]);
  return '$pbkdf2-sha256$5000$' + b64(t.salt) + '$' + btoa(bin);
}
function onHcCopyBtn() {
  var t = S.crackTarget;
  if (!t) { var m0 = document.getElementById('cfg-crack-msg'); if (m0) { m0.className = 'msg err'; m0.textContent = 'Pick a target first (the Crack button).'; } return; }
  copyText(hcLineFor(t), document.getElementById('cfg-crack-msg'), 'Hashcat line copied (mode 10900).');
}
function onHcRow(cli, user) {
  var list = cli ? S.cfgCli : S.cfgUsers, u = null;
  (list || []).forEach(function (x) { if (x.user === user) u = x; });
  if (!u || !u.hex) return;
  copyText(hcLineFor({ salt: u.salt, want: u.hex }), document.getElementById('cfg-an-msg'), 'Hashcat line ' + user + ' copied (mode 10900).');
}
function cfgEncFields(xml) {
  var out = [], seen = {}, m;
  function add(ctx, raw) {
    if (seen[raw]) return;
    seen[raw] = 1;
    var plain = hwFieldPlain(raw);
    if (plain === '' || /^[0-9a-f]{64}$/.test(plain)) return;
    out.push({ ctx: ctx, val: plain });
  }
  var re1 = /([A-Za-z0-9_:]+)="(\$[12][^"]*?\$)"/g;
  while ((m = re1.exec(xml))) add(m[1], m[2]);
  var re2 = /<([A-Za-z0-9_:]+)[^>]*>(\$[12][^<]*?\$)<\/\1>/g;
  while ((m = re2.exec(xml))) add(m[1], m[2]);
  return out;
}
function cfgAnalysisHtml(xml) {
  var users = S.cfgUsers && S.cfgUsers.length ? S.cfgUsers : parseCfgUsers(xml);
  var urows = users.length ? users.map(function (u) {
    var role = u.level === '0' ? 'Super-admin' : (u.level === '1' ? 'Normal' : 'lv' + esc(u.level));
    var pw = u.pwFound ? '<span class="pill bad mono">' + esc(u.pwFound) + '</span>' : (u.locked ? '<span class="dim">Locked (unreadable)</span>' : '<span class="mono">' + esc(u.pw) + '</span>');
    var act = u.hex ? '<button class="btn small" data-crack="' + esc(u.user) + '">Crack</button> <button class="btn small" data-hc="' + esc(u.user) + '">Hashcat</button>' : (u.locked ? '<span class="dim">Mode ' + esc(u.passmode || '?') + '</span>' : '');
    return '<tr><td data-h="Account" class="mono">' + esc(u.user) + '</td><td data-h="Role">' + role + '</td><td data-h="Active">' + (u.enabled === '0' ? 'Off' : 'Yes') + '</td><td data-h="Password">' + pw + '</td><td data-h="Action">' + act + '</td></tr>';
  }).join('') : '<tr><td colspan="5">No accounts in this file.</td></tr>';
  var wifi = cfgWifiList(xml);
  var wrows = wifi.length ? wifi.map(function (w) {
    return '<tr><td data-h="Radio" class="mono">.' + esc(w.instance) + '</td><td data-h="SSID">' + esc(w.ssid || '-') + '</td><td data-h="Password" class="mono">' + esc(w.psk ? w.psk : '(empty)') + '</td></tr>';
  }).join('') : '<tr><td colspan="3">No WiFi data in this file.</td></tr>';
  var tele = null;
  users.forEach(function (u) { if (u.user === 'telecomadmin') tele = u; });
  var note = tele ? (tele.locked ? (tele.hex ? 'telecomadmin locked (PBKDF2). Next step: Crack it in the table, or build a patched file below.' : 'telecomadmin mode ' + tele.passmode + ' (not supported yet). Next step: build a patched file below.') : 'telecomadmin plaintext: ' + tele.pw) : 'telecomadmin is not in this file.';
  var findings = auditFindings(users, S.cfgCli || [], S.cfgTelnet, wifi, wpsActive());
  var encFields = cfgEncFields(xml);
  var encHtml = encFields.length ? '<p class="dim" style="margin:12px 0 6px">Encrypted fields read (' + encFields.length + '):</p><div style="overflow-x:auto"><table class="grid"><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody>' + encFields.map(function (e) { return '<tr><td data-h="Field" class="mono">' + esc(e.ctx) + '</td><td data-h="Value" class="mono">' + esc(e.val) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="dim" style="font-size:12px">Includes PPPoE and broadband passwords. Do not share.</p>' : '';
  return auditHtml(findings) + '<div style="overflow-x:auto"><table class="grid"><thead><tr><th>Account</th><th>Role</th><th>Active</th><th>Password</th><th></th></tr></thead><tbody>' + urows + '</tbody></table></div>' +
    '<div style="overflow-x:auto;margin-top:8px"><table class="grid"><thead><tr><th>Radio</th><th>SSID</th><th>Password</th></tr></thead><tbody>' + wrows + '</tbody></table></div>' +
    '<p class="dim" style="font-size:12px">' + esc(note) + '</p>' + encHtml + cfgCliHtml();
}
var QUICK_DEFAULTS = ['admin', 'adminHW', 'telecomadmin', 'admintelecom', 'support', 'Support', 'root', 'user', 'guest', 'password', 'password123', 'admin123', '12345678', 'superadmin', 'huawei123', 'nE7jA%5m'];
function wpsActive() {
  for (var k in S.wps) { var md = S.wps[k] && S.wps[k].method; if (md && md !== '-' && md !== 'Disabled') return true; }
  return false;
}
function auditHtml(f) {
  var hi = 0, i;
  f = f || [];
  for (i = 0; i < f.length; i++) if (f[i].sev === 'high') hi++;
  var head = '<p class="dim" style="margin:0 0 6px">Security audit: ' + (f.length ? f.length + ' findings (' + hi + ' serious)' : 'no findings') + '.</p>';
  var sc = securityScore(f);
  var scStatus = sc.cls === 'on' ? 'up' : (sc.cls === 'warn' ? 'unknown' : 'down');
  var scoreHtml = '<div class="strip" style="margin:0 0 12px"><span class="status ' + scStatus + '">' + sc.score + '</span><div class="meta"><span>Security score <b>' + esc(sc.grade) + '</b></span><span class="dim">out of 100, minus 25 per serious finding and 10 per warning</span></div></div>';
  return scoreHtml + head + f.map(function (x) {
    var cls = x.sev === 'high' ? 'pill bad' : (x.sev === 'ok' ? 'pill on' : 'pill');
    var tag = x.sev === 'high' ? 'Serious' : (x.sev === 'ok' ? 'Info' : 'Check');
    return '<p style="margin:4px 0"><span class="' + cls + '">' + tag + '</span> ' + esc(x.text) + '</p>';
  }).join('');
}
function cfgIngest(text, name) {
  S.cfgText = text; S.cfgName = name; S.cfgPatched = ''; S.cfgPatchedTarget = ''; S.cfgGen = (S.cfgGen || 0) + 1;
  S.cfgUsers = parseCfgUsers(text);
  S.cfgUsers.forEach(function (u) { u.hex = (u.locked && u.passmode === '3' && u.stored) ? hwDecryptStored92(u.stored) : ''; u.pwFound = ''; });
  S.cfgCli = parseCfgCliUsers(text);
  S.cfgCli.forEach(function (c) { c.hex = c.stored ? hwDecryptStored92(c.stored) : ''; c.pwFound = ''; });
  S.cfgTelnet = parseCfgTelnet(text);
  S.crackTarget = null;
}
function cfgShowResults() {
  var out = document.getElementById('cfg-an-out');
  if (!out) return;
  out.innerHTML = cfgAnalysisHtml(S.cfgText);
  var pr = document.getElementById('cfg-patchrow');
  if (pr) pr.style.display = '';
  var ur = document.getElementById('cfg-uprow');
  if (ur) ur.style.display = '';
  var up = document.getElementById('cfg-up-patch');
  if (up) up.disabled = !S.cfgPatched;
}
async function runQuickDefaults(msg) {
  var myGen = S.cfgGen;
  var tgts = [];
  (S.cfgUsers || []).forEach(function (u) { if (u.hex) tgts.push(u); });
  (S.cfgCli || []).forEach(function (c) { if (c.hex) tgts.push(c); });
  if (!tgts.length) return;
  var i, j;
  for (i = 0; i < QUICK_DEFAULTS.length; i++) {
    var left = false;
    for (j = 0; j < tgts.length; j++) {
      var t = tgts[j];
      if (t.pwFound) continue;
      left = true;
      try { if (pbkdf2Sha256Hex(QUICK_DEFAULTS[i], t.salt, 5000, 32) === t.hex) t.pwFound = QUICK_DEFAULTS[i]; }
      catch (e) { if (msg) { msg.className = 'msg err'; msg.textContent = 'Quick check failed. Try again.'; } return; }
    }
    if (!left) break;
    if (S.cfgGen !== myGen) return;
    if (msg) msg.textContent = 'Check common passwords ' + (i + 1) + '/' + QUICK_DEFAULTS.length + '…';
    await new Promise(function (r) { setTimeout(r, 0); });
  }
  if (S.cfgGen !== myGen) return;
  var hits = tgts.filter(function (t) { return t.pwFound; }).length;
  cfgShowResults();
  if (msg) { msg.className = 'msg ' + (hits ? 'err' : 'ok'); msg.textContent = hits ? hits + ' account(s) with a common password (see findings).' : 'No common password from ' + QUICK_DEFAULTS.length + ' candidates.'; }
}
async function onCfgLive() {
  var msg = document.getElementById('cfg-an-msg');
  if (!msg) return;
  if (isLimited()) { msg.className = 'msg err'; msg.textContent = 'Needs a Support login (the config page is hidden for Admin).'; return; }
  msg.className = 'msg'; msg.textContent = 'Downloading config from the router…';
  var text = '';
  try { text = await fetchConfigText(); }
  catch (e) {
    if (e && e.expired) return boot(true);
    msg.className = 'msg err'; msg.textContent = 'Failed to read config from the router. Try downloading it manually.';
    return;
  }
  cfgIngest(text, 'router-live');
  cfgShowResults();
  msg.className = 'msg ok'; msg.textContent = 'Router config read (' + text.length + ' byte' + (text.length === 1 ? '' : 's') + ').';
  runQuickDefaults(msg);
}
function onCfgAnalyze() {
  var msg = document.getElementById('cfg-an-msg');
  var inp = document.getElementById('cfg-file');
  var f = inp && inp.files && inp.files[0];
  if (!f) { msg.className = 'msg err'; msg.textContent = 'Pick a config file first.'; return; }
  if (f.size > 10485760) { msg.className = 'msg err'; msg.textContent = 'Config file too big (max 10 MB).'; return; }
  msg.className = 'msg'; msg.textContent = 'Reading…';
  var rd = new FileReader();
  rd.onload = function () {
    var buf = new Uint8Array(rd.result || []);
    var enc = buf.length >= 8 && (new DataView(buf.buffer, buf.byteOffset, buf.byteLength).getUint32(0, true) === 1 || (buf[0] === 0x67 && buf[1] === 0x66 && buf[2] === 0x63 && buf[3] === 0x71));
    function proceed(text) {
      if (text.length > 20000000) { msg.className = 'msg err'; msg.textContent = 'Decoded config too big (max 20 MB).'; return; }
      if (text.indexOf('InternetGatewayDevice') < 0 || text.length < 1000) { msg.className = 'msg err'; msg.textContent = 'Not a valid config file.'; return; }
      cfgIngest(text, f.name);
      cfgShowResults();
      msg.className = 'msg ok'; msg.textContent = f.name + ' read (' + text.length + ' byte)' + (enc ? ', decrypted' : '') + '.';
      runQuickDefaults(msg);
    }
    if (enc) {
      msg.textContent = 'Decrypting encrypted config…';
      hwDecryptConfigXml(buf).then(proceed, function (e) { msg.className = 'msg err'; msg.textContent = 'Decrypt failed: ' + (e && e.message ? e.message : 'format not supported') + '.'; });
    } else {
      var text = '';
      try { text = new TextDecoder('utf-8', { fatal: false }).decode(buf); } catch (e) {}
      proceed(text);
    }
  };
  rd.onerror = function () { msg.className = 'msg err'; msg.textContent = 'Failed to read file. Try again.'; };
  rd.readAsArrayBuffer(f);
}
function onCfgPatch() {
  var msg = document.getElementById('cfg-patch-msg');
  var pwEl = document.getElementById('cfg-newpass');
  var pw = pwEl ? pwEl.value.trim() : '';
  if (!S.cfgText) { msg.className = 'msg err'; msg.textContent = 'Analyze a file first.'; return; }
  var target = ((document.getElementById('cfg-target') || {}).value || 'telecomadmin').trim();
  var r = patchCfgSuperadmin(S.cfgText, target, pw);
  if (!r.ok) { msg.className = 'msg err'; msg.textContent = r.err; return; }
  S.cfgPatched = r.text;
  S.cfgPatchedTarget = target;
  if (pwEl) pwEl.value = '';
  dlTextFile('hw_ctree-patched.xml', r.text, 'text/xml');
  document.getElementById('cfg-up-patch').disabled = false;
  msg.className = 'msg ok'; msg.textContent = 'Downloaded. Tick the backup confirmation, then upload it.';
}
async function uploadConfigXml(text) {
  try { await apiText('html/ssmp/common/StartFileLoad.asp'); } catch (e) {}
  var tok = null;
  try { tok = parseOnttoken(await apiText(CFGFILE_PAGE)); } catch (e) { if (e && e.expired) throw e; }
  if (!tok) return 'notoken';
  var fd = new FormData();
  fd.append('onttoken', tok);
  fd.append('browse', new Blob([text], { type: 'text/xml' }), 'hw_ctree.xml');
  var r = await fetchT('/cfgfileupload.cgi?RequestFile=html/ssmp/reset/reset.asp&FileType=config', { method: 'POST', body: fd, credentials: 'same-origin' }, 60000);
  var body = '';
  try { body = await r.text(); } catch (e) { return 'dropped'; }
  if (/(login\.cgi|GetRandCount|Waiting\.\.\.)/.test(body)) throw { expired: true };
  if (body.indexOf('s131a') >= 0) return 'reboot';
  if (body.indexOf('s1012') >= 0) return 'rejected';
  return (r.status >= 200 && r.status < 400) ? 'unknown' : 'http' + r.status;
}
async function onCfgUpload(which) {
  var msg = document.getElementById('cfg-up-msg');
  if (isLimited()) { msg.className = 'msg err'; msg.textContent = 'Needs a Support login (the config page is hidden for Admin).'; return; }
  var text = which === 'patch' ? S.cfgPatched : S.cfgText;
  var label = which === 'patch' ? 'patched file' : 'original file';
  if (!text) { msg.className = 'msg err'; msg.textContent = 'Analyze a file first.'; return; }
  var cb = document.getElementById('cfg-backup');
  if (!cb || !cb.checked) { msg.className = 'msg err'; msg.textContent = 'Tick the backup confirmation first.'; return; }
  if (text.indexOf('InternetGatewayDevice') < 0 || text.length < 1000) { msg.className = 'msg err'; msg.textContent = 'Not a valid config file.'; return; }
  if (!confirm('Upload ' + label + '? The router restarts for 2-3 minutes. A wrong file can brick it. Continue?')) return;
  msg.className = 'msg'; msg.textContent = 'Uploading ' + label + '…';
  var res;
  try { res = await uploadConfigXml(text); }
  catch (e) {
    if (e && e.expired) return boot(true);
    msg.className = 'msg err'; msg.textContent = 'Upload failed (network?). The router probably did not change.';
    return;
  }
  if (res === 'reboot') {
    msg.className = 'msg ok'; msg.textContent = 'Accepted, the router restarts. Wait 2-3 minutes, sign in again' + (which === 'patch' ? ' as ' + (S.cfgPatchedTarget || 'the patch target account') + '.' : '.');
    var myTab = S.tab;
    (function poll(n) {
      var live0 = document.getElementById('cfg-up-msg');
      if (n <= 0 || S.tab !== myTab || !live0) return;
      setTimeout(function () {
        fetchT('/', { method: 'HEAD', cache: 'no-store' }, 10000).then(function () {
          var live = document.getElementById('cfg-up-msg');
          if (live && S.tab === myTab) live.textContent += ' Router is up now.';
        }).catch(function () { poll(n - 1); });
      }, 5000);
    })(36);
  }
  else if (res === 'rejected') { msg.className = 'msg err'; msg.textContent = 'Rejected (s1012). File mismatch, or the account cannot upload.'; }
  else if (res === 'dropped') { msg.className = 'msg'; msg.textContent = 'Connection dropped (router may be restarting). Wait 2-3 minutes.'; }
  else if (res === 'notoken') { msg.className = 'msg err'; msg.textContent = 'Could not get an upload token (session?). Reload the console.'; }
  else { msg.className = 'msg err'; msg.textContent = 'Unknown response (' + res + '). Check the router manually.'; }
}
async function onCfgDl(btn) {
  var b = btn && btn.target ? btn.target : null;
  var msg = document.getElementById('cfg-msg');
  if (isLimited()) { msg.className = 'msg err'; msg.textContent = 'Needs a Support login (the config page is hidden for Admin).'; return; }
  if (!confirm('Download config? The file holds plaintext passwords. Store it safely.')) return;
  if (b) b.disabled = true;
  msg.className = 'msg'; msg.textContent = 'Downloading…';
  try {
    await downloadConfig();
    msg.className = 'msg ok'; msg.textContent = 'Config file downloaded.';
  } catch (e) {
    if (e && e.expired) return boot(true);
    msg.className = 'msg err'; msg.textContent = 'Download failed. Try again.';
  }
  if (b) b.disabled = false;
}
var SPEED = {
  lat: 'https://cdn.jsdelivr.net/npm/jquery@3.7.1/package.json',
  cfDown: ['https://t0.speed.cloudflare.com/__down?bytes=8000000', 'https://t1.speed.cloudflare.com/__down?bytes=8000000', 'https://t2.speed.cloudflare.com/__down?bytes=8000000', 'https://t3.speed.cloudflare.com/__down?bytes=8000000'],
  cfUp: ['https://t0.speed.cloudflare.com/__up', 'https://t1.speed.cloudflare.com/__up'],
  jsDown: ['https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js', 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css'],
  capDown: 60e6, capDownAlt: 30e6, capUp: 20e6
};
var TACH_KEY = 'hgconsole-speedlocal';
var speedSrvFail = 0;
function speedBust(url) {
  return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'x=' + Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36);
}
function speedResHtml() {
  var s = S.speed;
  if (!s) return '<p class="dim" style="font-size:13px">Measures ping, download, upload. Needs internet; uses about ' + Math.round((SPEED.capDown + SPEED.capUp) / 1e6) + ' MB of data.</p>';
  return kvHtml([
    ['Ping LAN', s.lan == null ? '-' : s.lan.toFixed(0) + ' ms'],
    ['Ping internet', s.net == null ? '-' : s.net.toFixed(0) + ' ms (jitter ' + s.jit.toFixed(0) + ' ms' + (s.pingSrv ? ', ' + s.pingSrv : '') + ')'],
    ['Download', s.down == null ? 'failed' : s.down.toFixed(1) + ' Mbps' + (s.downSrv ? ' (' + s.downSrv + ')' : '')],
    ['Upload', s.up == null ? 'not measured' : s.up.toFixed(1) + ' Mbps' + (s.upSrv ? ' (' + s.upSrv + ')' : '')],
    ['Time', s.at]
  ]);
}
function speedLive(t) { var el = document.getElementById('speed-live'); if (el) el.textContent = t; }
function speedFetch(url, opt, ms) {
  var c = new AbortController();
  if (S.speedControllers) S.speedControllers.add(c);
  var to = setTimeout(function () { try { c.abort(); } catch (e) {} }, ms);
  function clean() { clearTimeout(to); if (S.speedControllers) S.speedControllers.delete(c); }
  return fetch(url, Object.assign({}, opt, { signal: c.signal })).then(function (r) { clean(); return r; }, function (e) { clean(); throw e; });
}
async function speedPing(times) {
  var ds = [];
  for (var i = 0; i < times; i++) {
    try {
      var t0 = performance.now();
      var r = await speedFetch(speedBust(SPEED.lat), { cache: 'no-store', mode: 'cors', credentials: 'omit' }, 8000);
      await r.arrayBuffer();
      ds.push(performance.now() - t0);
    } catch (e) {}
  }
  if (!ds.length) throw new Error('ping failed');
  var avg = ds.reduce(function (a, b) { return a + b; }, 0) / ds.length;
  var jit = 0;
  for (var j = 1; j < ds.length; j++) jit += Math.abs(ds[j] - ds[j - 1]);
  return { avg: avg, jit: ds.length > 1 ? jit / (ds.length - 1) : 0 };
}
async function speedLan() {
  var ds = [];
  for (var i = 0; i < 3; i++) {
    try {
      var t0 = performance.now();
      await (await speedFetch('/', { cache: 'no-store', credentials: 'same-origin' }, 8000)).text();
      ds.push(performance.now() - t0);
    } catch (e) {}
  }
  if (!ds.length) throw new Error('ping failed');
  return ds.reduce(function (a, b) { return a + b; }, 0) / ds.length;
}
async function speedLatencyCF(times) {
  var ds = [];
  for (var i = 0; i < times; i++) {
    try {
      var t0 = performance.now();
      var r = await speedFetch('https://speed.cloudflare.com/__down?bytes=0', { cache: 'no-store', mode: 'cors', credentials: 'omit' }, 8000);
      await r.arrayBuffer();
      ds.push(performance.now() - t0);
    } catch (e) {}
  }
  if (!ds.length) throw new Error('ping failed');
  var avg = ds.reduce(function (a, b) { return a + b; }, 0) / ds.length;
  var jit = 0;
  for (var j = 1; j < ds.length; j++) jit += Math.abs(ds[j] - ds[j - 1]);
  return { avg: avg, jit: ds.length > 1 ? jit / (ds.length - 1) : 0 };
}
async function bridgeSpeed(body, ms) {
  var c = new AbortController();
  if (S.speedControllers) S.speedControllers.add(c);
  var to = setTimeout(function () { c.abort(); }, ms);
  try {
    var r = await fetch(serverBase() + '/speed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: c.signal });
    if (!r.ok && r.status === 404) throw new Error('bridge-old');
    return await r.json();
  } catch (e) {
    if (e && e.message === 'bridge-old') throw e;
    throw new Error('bridge-down');
  } finally { clearTimeout(to); if (S.speedControllers) S.speedControllers.delete(c); }
}
async function serverProbe() {
  var r = await bridgeSpeed({ op: 'probe' }, 35000);
  return (r && r.ok) ? r : null;
}
async function serverMeasure(kind, secs) {
  var myGen = S.speedGen;
  var r = await bridgeSpeed({ op: kind, secs: secs }, (secs + 25) * 1000);
  if (!r || !r.ok || !r.bytes || !r.ms) return null;
  if (S.speedGen !== myGen) return null;
  var mbps = r.bytes * 8 / (r.ms / 1000) / 1e6;
  S.speedTarget = mbps;
  if (mbps > S.speedPeak) S.speedPeak = mbps;
  var el = document.getElementById('speed-live');
  if (el) el.textContent = (S.speedPhase || 'Measuring') + '… ' + mbps.toFixed(1) + ' Mbps';
  return mbps;
}
async function probeServer() {
  var msg = document.getElementById('tach-msg');
  function say(t, ok) { if (msg) { msg.className = ok === true ? 'msg ok' : ok === false ? 'msg err' : 'msg'; msg.textContent = t; } }
  say('Checking…');
  try {
    var srv = await serverProbe();
    if (srv && srv.down && srv.down.ok && srv.up && srv.up.ok) {
      S.speedLocal = { via: 'server' };
      speedSrvFail = 0;
      try { localStorage.setItem(TACH_KEY, JSON.stringify(S.speedLocal)); } catch (e) {}
      say('Console server ready. It measures from the PC, bypassing browser CORS.', true);
      return;
    }
    if (srv) {
      var dOk = !!(srv.down && srv.down.ok), uOk = !!(srv.up && srv.up.ok);
      say('Console server reached, but Cloudflare is partly blocked from the PC (download ' + (dOk ? 'OK' : 'not') + ', upload ' + (uOk ? 'OK' : 'not') + '). The speed test still runs in the browser via Cloudflare.');
      return;
    }
  } catch (e) { if (e && e.message === 'bridge-old') { say('Console server is outdated. Restart run.cmd (Ctrl+C, double-click it again).', false); return; } }
  say('Console server not running. That is fine; the speed test runs in the browser via Cloudflare.');
}
async function speedDown(urls, secs, workers, cap) {
  var acc = { bytes: 0, errors: 0 };
  var myGen = S.speedGen;
  var t0 = performance.now(), deadline = t0 + secs * 1000;
  var liveTimer = setInterval(function () {
    var el = document.getElementById('speed-live');
    if (el && S.speedRunning && S.speedGen === myGen) {
      var el2 = (performance.now() - t0) / 1000;
      if (el2 > 0.5) {
        var inst = acc.bytes * 8 / el2 / 1e6;
        el.textContent = (S.speedPhase || 'Downloading') + '… ' + inst.toFixed(1) + ' Mbps';
        S.speedTarget = inst;
        if (inst > S.speedPeak) S.speedPeak = inst;
      }
    }
  }, 500);
  async function worker(k) {
    var i = 0;
    while (performance.now() < deadline && S.speedRunning && S.speedGen === myGen && acc.bytes < cap) {
      try {
        var r = await speedFetch(speedBust(urls[(i++ + k) % urls.length]), { cache: 'no-store', mode: 'cors', credentials: 'omit' }, 15000);
        if (!r.ok) throw new Error('http');
        acc.bytes += (await r.arrayBuffer()).byteLength;
      } catch (e) {
        acc.errors++;
        if (acc.errors > 40) return;
        await sleep(150);
      }
    }
  }
  var ws = [];
  for (var k = 0; k < workers; k++) ws.push(worker(k));
  await Promise.all(ws);
  clearInterval(liveTimer);
  if (!acc.bytes) return null;
  return acc.bytes * 8 / ((performance.now() - t0) / 1000) / 1e6;
}
async function speedUp(url, secs, workers, cap) {
  var acc = { bytes: 0, errors: 0 };
  var myGen = S.speedGen;
  var t0 = performance.now(), deadline = t0 + secs * 1000;
  var chunk = new Blob([new Uint8Array(256 * 1024)]);
  var upTimer = setInterval(function () {
    var el = document.getElementById('speed-live');
    if (el && S.speedRunning && S.speedGen === myGen) {
      var el2 = (performance.now() - t0) / 1000;
      if (el2 > 0.5) {
        var inst = acc.bytes * 8 / el2 / 1e6;
        el.textContent = (S.speedPhase || 'Uploading') + '… ' + inst.toFixed(1) + ' Mbps';
        S.speedTarget = inst;
        if (inst > S.speedPeak) S.speedPeak = inst;
      }
    }
  }, 500);
  async function worker() {
    while (performance.now() < deadline && S.speedRunning && S.speedGen === myGen && acc.bytes < cap) {
      try {
        var r = await speedFetch(url, { method: 'POST', mode: 'cors', credentials: 'omit', body: chunk, cache: 'no-store' }, 15000);
        if (!r.ok) throw new Error('http');
        await r.text();
        acc.bytes += chunk.size;
      } catch (e) {
        acc.errors++;
        if (acc.errors > 12) return;
        await sleep(200);
      }
    }
  }
  var ws = [];
  for (var k = 0; k < workers; k++) ws.push(worker());
  await Promise.all(ws);
  clearInterval(upTimer);
  if (!acc.bytes) return null;
  return acc.bytes * 8 / ((performance.now() - t0) / 1000) / 1e6;
}
async function onSpeedRun() {
  if (S.speedRunning) {
    S.speedRunning = false;
    S.speedStopped = true;
    if (S.speedAbort) S.speedAbort();
    speedLive('Stopping…');
    return;
  }
  S.speedRunning = true;
  S.speedStopped = false;
  S.speedGen = (S.speedGen || 0) + 1;
  var myGen = S.speedGen;
  S.speedControllers = new Set();
  S.speedAbort = function () { S.speedControllers.forEach(function (c) { try { c.abort(); } catch (e) {} }); };
  var btn = document.getElementById('speed-run');
  if (btn) { btn.textContent = 'Stop'; btn.classList.remove('primary'); btn.classList.add('danger'); }
  S.speedShown = 0; S.speedTarget = 0; S.speedPeak = 0;
  gaugeSet(0, 10);
  requestAnimationFrame(gaugeLoop);
  var res = { lan: null, net: null, jit: null, pingSrv: '', down: null, downSrv: '', up: null, upSrv: '', at: now() };
  try {
    speedLive('Ping LAN…');
    try { res.lan = await speedLan(); } catch (e) {}
    speedLive('Ping internet…');
    try { var p = await speedLatencyCF(6); res.net = p.avg; res.jit = p.jit; res.pingSrv = 'Cloudflare'; }
    catch (e) { try { var p2 = await speedPing(5); res.net = p2.avg; res.jit = p2.jit; res.pingSrv = 'jsDelivr'; } catch (e2) {} }
    var downs = [];
    if (S.speedLocal && S.speedLocal.via === 'server' && !S.speedStopped && speedSrvFail < 2) {
      S.speedPhase = 'Measuring download via the console server';
      speedLive(S.speedPhase + '…');
      try { res.down = await serverMeasure('down', 6); } catch (e) { res.down = null; }
      if (S.speedGen === myGen) { if (res.down != null) { res.downSrv = 'console server'; speedSrvFail = 0; } else speedSrvFail++; }
    }
    downs.push({ label: 'Cloudflare', urls: SPEED.cfDown, secs: 6, workers: 6, cap: SPEED.capDown });
    downs.push({ label: 'jsDelivr', urls: SPEED.jsDown, secs: 8, workers: 6, cap: SPEED.capDownAlt });
    for (var di = 0; di < downs.length && !S.speedStopped && S.speedGen === myGen && res.down == null; di++) {
      S.speedPhase = 'Downloading via ' + downs[di].label;
      speedLive(S.speedPhase + '…');
      try { res.down = await speedDown(downs[di].urls, downs[di].secs, downs[di].workers, downs[di].cap); } catch (e) { res.down = null; }
      if (res.down != null) { res.downSrv = downs[di].label; break; }
    }
    var ups = [];
    if (S.speedLocal && S.speedLocal.via === 'server' && !S.speedStopped && speedSrvFail < 2) {
      S.speedPhase = 'Measuring upload via the console server';
      speedLive(S.speedPhase + '…');
      try { res.up = await serverMeasure('up', 5); } catch (e) { res.up = null; }
      if (S.speedGen === myGen) { if (res.up != null) { res.upSrv = 'console server'; speedSrvFail = 0; } else speedSrvFail++; }
    }
    ups.push({ label: 'Cloudflare', url: SPEED.cfUp[0], secs: 5, workers: 4, cap: SPEED.capUp });
    for (var ui = 0; ui < ups.length && !S.speedStopped && S.speedGen === myGen && res.up == null; ui++) {
      S.speedPhase = 'Uploading via ' + ups[ui].label;
      speedLive(S.speedPhase + '…');
      try { res.up = await speedUp(ups[ui].url, ups[ui].secs, ups[ui].workers, ups[ui].cap); } catch (e) { res.up = null; }
      if (res.up != null) { res.upSrv = ups[ui].label; break; }
    }
    if (S.speedGen === myGen) S.speedPhase = '';
    if (!S.speedStopped && S.speedGen === myGen) {
      S.speed = res;
      histSave(res);
      var box = document.getElementById('speed-res');
      if (box) box.innerHTML = speedResHtml();
      var hb = document.getElementById('speed-hist');
      if (hb) hb.innerHTML = histHtml();
    }
    if (S.speedGen === myGen) speedLive(S.speedStopped ? 'Stopped.' : (res.down == null && res.net == null ? 'Failed. Check the internet and try again.' : 'Done.'));
  } finally {
    if (S.speedGen !== myGen) return;
    S.speedRunning = false;
    S.speedAbort = null;
    gaugeSet(res.down || 0, gaugeMax(Math.max(res.down || 0, 1)));
    var b2 = document.getElementById('speed-run');
    if (b2) { b2.textContent = 'Run speed test'; b2.classList.add('primary'); b2.classList.remove('danger'); }
  }
}
async function onReboot() {
  if (!confirm('Restart the router? Internet drops for 1-2 minutes.')) return;
  clearInterval(reloadTimer);
  clearInterval(availTimer);
  var root = $('#hgconsole');
  root.innerHTML = '<div class="wrap"><div class="panel"><div class="state"><p class="t">Sending restart command…</p><p>Do not power off the router.</p></div></div></div>';
  try {
    var res = await sendReboot();
    if (res.ok === null) {
      viewFatal(root, 'Restart status uncertain', 'Connection dropped while sending the command. Watch the router lights; if online, reload this page.');
      return;
    }
    if (!res.ok) {
      viewFatal(root, 'Restart failed (' + res.code + ')', 'Command rejected. Try again or restart from the stock UI.');
      return;
    }
  } catch (e) {
    if (e && e.expired) return boot(true);
    viewFatal(root, 'Restart failed (network)', 'Command not sent. Check the connection and try again.');
    return;
  }
  root.innerHTML = '<div class="wrap"><div class="panel"><div class="state"><p class="t">Router restart…</p><p id="rb-count">Waiting for the router, check 0 of 18.</p></div></div></div>';
  var tries = 0;
  async function poll() {
    tries++;
    try {
      var c = new AbortController();
      var to = setTimeout(function () { c.abort(); }, 8000);
      var r = await fetch('/', { credentials: 'same-origin', cache: 'no-store', signal: c.signal });
      var t = await r.text();
      clearTimeout(to);
      if (r.ok && t.length > 200 && t.indexOf('Waiting...') < 0 && /login\.cgi|LoginTimes|MainPage|HG8245/i.test(t)) { location.reload(); return; }
    } catch (e) {}
    if (tries >= 18) {
      viewFatal(root, 'Router not online yet', 'Wait a moment, then reload this page.');
      return;
    }
    var c2 = $('#rb-count');
    if (c2) c2.textContent = 'Waiting for the router, check ' + tries + ' of 18.';
    setTimeout(poll, 10000);
  }
  setTimeout(poll, 15000);
}

function viewLoading(root, what) {
  root.innerHTML = '<div class="wrap"><div class="panel"><div class="state"><p class="t">Loading ' + esc(what) + '…</p><p>Contacting ' + esc(ROUTER_HOST) + '</p></div></div></div>';
}
function viewFatal(root, title, desc) {
  root.innerHTML = '<div class="wrap"><div class="panel"><div class="state"><p class="t">' + esc(title) + '</p><p>' + esc(desc) + '</p>' +
    '<button class="btn primary" id="fatal-retry">Try again</button> ' +
    '<button class="btn" id="fatal-stock">Open stock UI</button></div></div></div>';
  $('#fatal-retry').addEventListener('click', function () { boot(true); });
  $('#fatal-stock').addEventListener('click', function () {
    try { sessionStorage.setItem(OFF_KEY, OFF_VAL); } catch (e) {}
    location.href = '/index.asp';
  });
}
function viewLogin(root, info, loginSrc) {
  var lock = info.lockLeft && info.lockLeft !== '0' ? 'Locked ' + info.lockLeft + ' seconds after repeated failures. Wait for the countdown.' : '';
  var tries = parseInt(info.times, 10);
  var left = info.times && info.times !== '0' ? 'Attempts left before lockout: ' + (isNaN(tries) ? '?' : Math.max(0, 3 - tries)) + '.' : '';
  root.innerHTML = '<div class="wrap"><div class="login-box"><div class="panel">' +
    '<h2>Sign in to router</h2><p class="sub">Session expired or not signed in. Credentials are only sent to ' + esc(ROUTER_HOST) + '.</p>' +
    (lock ? '<p class="sub">' + esc(lock) + '</p>' : '') +
    (left ? '<p class="sub">' + esc(left) + '</p>' : '') +
    '<div class="field"><label for="lg-u">Account name</label><input type="text" id="lg-u" value="Support" autocomplete="username"></div>' +
    '<div class="field"><label for="lg-p">Password</label>' +
    '<div class="pw-wrap"><input type="password" id="lg-p" autocomplete="current-password">' +
    '<button class="btn" data-eyetarget="lg-p" title="Show password" aria-label="Show password">' + ICONS.eye + '</button></div></div>' +
    '<div class="msg" id="lg-msg"></div>' +
    '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn primary" id="lg-go" style="flex:1;justify-content:center">Sign in</button>' +
    '<button class="btn" id="lg-stock">Stock UI</button></div>' +
    '</div></div></div>';
  $('#lg-stock').addEventListener('click', function () {
    try { sessionStorage.setItem(OFF_KEY, OFF_VAL); } catch (e) {}
    location.href = '/login.asp';
  });
  async function go() {
    var u = $('#lg-u').value.trim(), p = $('#lg-p').value, m = $('#lg-msg');
    if (!u || !p) { m.className = 'msg err'; m.textContent = 'Enter a name and password.'; return; }
    m.className = 'msg'; m.textContent = 'Contacting router…';
    $('#lg-go').disabled = true;
    try {
      var token = (loginSrc && parseRandCnt(loginSrc)) || await fetchToken();
      if (!token) throw new Error('no token');
      realLogin(u, p, token);
    } catch (e) {
      m.className = 'msg err'; m.textContent = 'The router did not respond. Check the connection and try again.';
      $('#lg-go').disabled = false;
    }
  }
  $('#lg-go').addEventListener('click', go);
  $('#lg-u').addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
  $('#lg-p').addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
  var lgEye = root.querySelector('[data-eyetarget="lg-p"]');
  if (lgEye) bindEye(lgEye, $('#lg-p'));
}

async function loadDevices() {
  var src = await apiText(DEV_PAGE, '');
  var devs = parseDevices(src);
  if (devs.length) S.devices = devs;
  try { S.stats = parseDevStats(await apiText(DEV_DETAIL_PAGE)); } catch (e) { if (e && e.expired) throw e; }
}
async function loadRadios() {
  var pages = [];
  try { pages.push(await apiText(WLAN_PAGE)); } catch (e) { if (e && e.expired) throw e; }
  try { pages.push(await apiText(WLAN_PAGE + '?2G')); } catch (e) { if (e && e.expired) throw e; }
  var keys = {};
  pages.forEach(function (p) {
    callArgs(p, 'stPreSharedKey').forEach(function (a) { if (a.length >= 2 && a[0] && a[1]) keys[a[0]] = a[1]; });
  });
  var map = {};
  pages.forEach(function (p) {
    parseWlan(p).forEach(function (r) {
      if (!r.password && keys[r.domain + '.PreSharedKey.1'] && !/^\*+$/.test(keys[r.domain + '.PreSharedKey.1'])) { r.password = keys[r.domain + '.PreSharedKey.1']; r.masked = false; }
      if (!map[r.domain] || (!map[r.domain].password && r.password)) map[r.domain] = r;
    });
  });
  var list = Object.keys(map).map(function (k) { return map[k]; });
  var wps = {};
  pages.forEach(function (p) {
    var m = parseWps(p);
    Object.keys(m).forEach(function (k) { if (!wps[k]) wps[k] = m[k]; });
  });
  if (Object.keys(wps).length) S.wps = wps;
  if (list.length) S.radios = list;
}
async function loadWan() {
  var order = WAN_SRC === 'info' ? ['info', 'list'] : ['list', 'info'];
  var gotWan = false;
  for (var i = 0; i < order.length; i++) {
    if (order[i] === 'list') {
      try {
        var token = parseMainPageToken(await apiText(MAIN_PAGE));
        if (!token) continue;
        var w = parseWan(await apiText(WAN_LIST_PAGE, 'x.X_HW_Token=' + encodeURIComponent(token)));
        if (w.length && !gotWan) { S.wan = w; WAN_SRC = 'list'; gotWan = true; }
      } catch (e) { if (e && e.expired) throw e; }
    } else {
      try {
        var src = await apiText(WAN_INFO_PAGE);
        var w2 = parseWan(src);
        if (w2.length && !gotWan) { S.wan = w2; WAN_SRC = 'info'; gotWan = true; }
        var st = parseWanStats(src);
        if (st) S.wanStats = st;
      } catch (e) { if (e && e.expired) throw e; }
    }
  }
}
async function loadSys() {
  var jobs = [
    fetchSmart(SYS_PAGE).then(function (t) {
      var s = parseSysInfo(t);
      if (s.model || s.serial || s.uptime != null) { S.sys = s; if (s.model) S.model = s.model; }
      var o = parseOntReg(t);
      if (o) S.ontReg = o;
    }),
    fetchSmart(OPTIC_PAGE).then(function (t) {
      var o = parseOptic(t);
      if (o.tx !== '' || o.rx !== '' || o.status !== '') S.optic = o;
    }),
    fetchSmart(ETH_PAGE).then(function (t) {
      var e = parseEth(t);
      if (e.length) S.eth = e;
    })
  ];
  var results = await Promise.all(jobs.map(function (j) {
    return j.then(function () { return null; }, function (e) { return e; });
  }));
  results.forEach(function (e) { if (e && e.expired) throw e; });
}
async function loadWlanInfoOnly() {
  try {
    var t = await fetchSmart(WLANINFO_PAGE);
    var w = parseWlanInfo(t);
    if (w.chan || w.chip24 || w.chip5) S.wlaninfo = w;
    var st = parseWlanStats(t);
    if (st.length) S.wlanStats = st;
  } catch (e) { if (e && e.expired) throw e; }
}
function mergeSta() {
  S.sta.forEach(function (d) {
    var dev = S.devices.filter(function (x) { return x.mac === d.mac; })[0];
    if (!dev || !dev.online || !dev.wifi) return;
    var st = S.stats[d.mac] || {};
    var rssi = parseInt(d.rssi, 10);
    if (!isNaN(rssi)) st.rssi = rssi;
    var rate = parseInt(d.rate, 10);
    if (!isNaN(rate) && rate > 0) st.rate = rate;
    if (d.uptime) st.minutes = Math.floor(d.uptime / 60);
    S.stats[d.mac] = st;
  });
}
async function loadStaQuiet() {
  try {
    var list = parseStaList(await fetchSmart(STA_QUERY_PAGE));
    if (list.length) { S.sta = list; S.staAt = now(); mergeSta(); }
  } catch (e) { if (e && e.expired) throw e; }
}
async function loadSelfTest() {
  try {
    var t = parseSelfTest(await fetchSmart(SELFTEST_PAGE));
    if (t.length) S.selftest = t;
  } catch (e) { if (e && e.expired) throw e; }
}
async function loadAdvanced() {
  var jobs = [
    fetchSmart(MAC_PAGE).then(function (t) {
      var m = parseMacFilter(t);
      if (m.list.length || t.indexOf('stMacFilter') >= 0 || t.indexOf('WhiteList') >= 0) S.mac = m;
    }),
    fetchSmart(DHCPSTATIC_PAGE).then(function (t) {
      var l = parseDhcpStatic(t);
      if (l.length || t.indexOf('stDhcp') >= 0) S.dhcpStatic = l;
    }),
    apiText(DHCPLEASE_PAGE, '').then(function (t) {
      var l = parseDhcpLeases(t);
      if (l.length) S.dhcpLeases = l;
    }, function (e) {
      if (e && e.expired) throw e;
      return apiText(RAND_TOKEN_PAGE).then(function (rt) {
        var tok = parseOnttoken(rt) || '';
        if (!tok) return;
        return apiText(DHCPLEASE_PAGE, 'x.X_HW_Token=' + encodeURIComponent(tok)).then(function (t) {
          var l = parseDhcpLeases(t);
          if (l.length) S.dhcpLeases = l;
        }, function () {});
      }, function () {});
    }),
    fetchSmart(DMZ_PAGE).then(function (t) {
      var l = parseDmz(t);
      if (l.length || t.indexOf('stDMZInfo') >= 0) S.dmz = l;
    }),
    fetchSmart(ONTSTATE_PAGE).then(function (t) {
      var o = parseOntState(t);
      if (o.pon || o.reg) S.ont = o;
    }),
    fetchSmart(DHCPSRV_PAGE).then(function (t) {
      var d = parseDhcpSrv(t);
      if (d.dns1 || d.dns2) S.dhcpSrv = d;
    }),
    fetchSmart(FIREWALL_PAGE).then(function (t) {
      var f = parseFirewall(t);
      if (f) S.firewall = f;
    }),
    fetchSmart(ALG_PAGE).then(function (t) {
      var a = parseAlg(t);
      if (a.length) S.alg = a;
    }),
    fetchSmart(TR069_PAGE).then(function (t) {
      var r = parseTr069(t);
      if (r.enabled || r.url) S.tr069 = r;
    })
  ];
  var results = await Promise.all(jobs.map(function (j) {
    return j.then(function () { return null; }, function (e) { return e; });
  }));
  results.forEach(function (e) { if (e && e.expired) throw e; });
}
async function loadStatusExtra() {
  var jobs = [
    fetchSmart(SNTP_PAGE).then(function (t) {
      var s = parseSntp(t);
      if (s) S.sntp = s;
    }),
    fetchSmart(ARPPING_PAGE).then(function (t) {
      var parsed = parseArpPing(t);
      if (String(t || '').indexOf('ArpPingItem') >= 0 || parsed.length) S.arp = parsed;
    }),
    fetchSmart(USERS_PAGE).then(function (t) {
      var u = parseUsers(t);
      if (u.length) S.users = u;
    }),
    fetchSmart(MAIN_PAGE).then(function (t) {
      var r = parseRepeater(t);
      if (r) S.repeater = r;
    })
  ];
  var results = await Promise.all(jobs.map(function (j) {
    return j.then(function () { return null; }, function (e) { return e; });
  }));
  results.forEach(function (e) { if (e && e.expired) throw e; });
}
async function loadProvVoipHome() {
  var jobs = [
    apiText(PROV_STATE_PAGE, '').then(function (t) {
      var p = parseProvisioning(t);
      if (p) S.prov = p;
    }, function (e) { if (e && e.expired) throw e; }),
    fetchSmart(VOIP_PAGE).then(function (t) {
      var v = parseVoip(t);
      if (v.length) { S.voip = v; return; }
      return fetchSmart(VOIP_ALT_PAGE).then(function (t2) {
        var v2 = parseVoip(t2);
        if (v2.length) S.voip = v2;
      });
    }),
    fetchSmart(HOMENET_PAGE).then(function (t) {
      var h = parseHomeNet(t);
      if (h.aps.length || h.ssids.length || h.plc.length) S.homenet = h;
    })
  ];
  var results = await Promise.all(jobs.map(function (j) {
    return j.then(function () { return null; }, function (e) { return e; });
  }));
  results.forEach(function (e) { if (e && e.expired) throw e; });
}
async function loadNetwork() {
  var jobs = [
    fetchSmart(DHCPSRV_FULL_PAGE).then(function (t) {
      var d = parseDhcpServer(t);
      if (d) {
        S.dhcpSrvFull = d; S.dns = [d.dns1, d.dns2];
        if (!loadJSON(DNS_ORIG_KEY, null) && d.dns1) saveJSON(DNS_ORIG_KEY, [d.dns1, d.dns2]);
      }
    }),
    fetchSmart(DNSHOSTS_LIST_PAGE).then(function (t) {
      var l = parseDnsHosts(t);
      if (l.length || t.indexOf('DnsHostsItemClass') >= 0) S.dnsHosts = l;
    }),
    fetchSmart(PORTMAP_PAGE).then(function (t) {
      var l = parsePortMap(t);
      if (l.length || t.indexOf('stPortMap') >= 0) S.portmaps = l;
    }),
    fetchSmart(FIREWALL_PAGE).then(function (t) {
      var f = parseFirewallFull(t);
      if (f) S.firewallFull = f;
    }),
    fetchSmart(WLANADV_PAGE + '?2G').then(function (t) {
      var l = parseWlanAdv(t);
      if (l.length) S.wlanAdv['2G'] = l[0];
    }),
    fetchSmart(WLANADV_PAGE + '?5G').then(function (t) {
      var l = parseWlanAdv(t);
      if (l.length) S.wlanAdv['5G'] = l[0];
    }),
    fetchSmart(PARENTAL_INFO_PAGE).then(function (t) {
      var p = parseParental(t);
      if (p.rules.length || p.templates.length || t.indexOf('ChildListClass') >= 0) S.parental = p;
    }),
    fetchSmart(DDNS_PAGE).then(function (t) {
      var l = parseDdns(t);
      if (l.length || t.indexOf('stDdns') >= 0) S.ddns = l;
    }),
    fetchSmart(UPNP_PAGE).then(function (t) {
      var u = parseUpnp(t);
      if (u) S.upnp = u;
    }),
    fetchSmart(ONTAUTH_PAGE).then(function (t) {
      var o = parseOntAuth(t);
      if (o) S.ontAuth = o;
    }),
    fetchSmart(ACL_PAGE).then(function (t) {
      var a = parseAcl(t);
      if (a) S.acl = a;
    })
  ];
  var results = await Promise.all(jobs.map(function (j) {
    return j.then(function () { return null; }, function (e) { return e; });
  }));
  results.forEach(function (e) { if (e && e.expired) throw e; });
}
async function loadSupport() {
  if (!S.support) {
    var found = await probePaths(SUPPORT_CANDIDATES);
    if (found) S.support = found;
  }
}
async function loadFwProbe() {
  if (!S.fwpage) {
    var found = await probePaths(FW_CANDIDATES);
    if (found) S.fwpage = found;
  }
}
async function loadAll(manual) {
  if (manual) {
    S.loaded[S.tab] = false;
    snapTab(S.tab);
    await loadTab(S.tab);
    restoreTab(S.tab);
    return;
  }
  snapTab(S.tab);
  try {
    await loadDevices();
    S.updated = now();
    render();
    restoreTab(S.tab);
  } catch (e) {
    if (e && e.expired) return boot(true);
  }
}
async function boot(rel) {
  if (booting) return;
  booting = true;
  try {
    var root = $('#hgconsole');
    viewLoading(root, rel ? 'resume session' : 'session');
    try {
      await loadDevices();
      await loadWan();
      await loadStaQuiet();
    } catch (e) {
      if (e && e.expired) {
        var info = { lockLeft: '', times: '' }, src = '';
        try { src = await apiText('login.asp'); info = parseLoginVars(src); }
        catch (x) { try { src = await apiText(''); info = parseLoginVars(src); } catch (y) {} }
        viewLogin(root, info, src);
        return;
      }
      viewFatal(root, 'Router not responding', 'Check the cable or WiFi to the router, then try again.');
      return;
    }
    S.updated = now();
    S.loaded.overview = true;
    availTick(true);
    render();
    loadPubIp();
    loadRole();
    if (S.tab !== 'overview' && !S.loaded[S.tab]) loadTab(S.tab);
    clearInterval(reloadTimer);
    reloadTimer = setInterval(function () {
      if (document.hidden || saving || S.tab !== 'overview') return;
      loadDevices().then(function () { checkWanNotif(); snapTab(S.tab); S.updated = now(); render(); restoreTab(S.tab); }).catch(function (e) { if (e && e.expired) boot(true); });
    }, RELOAD_MS);
    clearInterval(availTimer);
    availTimer = setInterval(function () {
      if (document.hidden) return;
      if (S.tab !== 'overview') {
        loadWan().then(function () { return loadSys(); }).then(function () { availTick(false); }).catch(function (e) { if (e && e.expired) boot(true); });
      } else availTick(false);
    }, 5 * 60 * 1000);
  } finally {
    booting = false;
  }
}

function notifOn() { try { return localStorage.getItem(NOTIF_KEY) === '1' && typeof Notification !== 'undefined' && Notification.permission === 'granted'; } catch (e) { return false; } }
function fireNotif(title, body) { if (!notifOn()) return; try { new Notification(title, { body: body }); } catch (e) {} }
function checkWanNotif() {
  var cw = (inet() || {}).status || null;
  if (notifOn() && lastWanStatus === 'Connected' && cw === 'Disconnected') fireNotif('Internet down', 'WAN changed to Disconnected at ' + now() + '.');
  lastWanStatus = cw;
}
function onNotifToggle() {
  var msg = document.getElementById('notif-msg');
  if (typeof Notification === 'undefined') { if (msg) { msg.className = 'msg err'; msg.textContent = 'The browser does not support notifications.'; } return; }
  if (notifOn()) { try { localStorage.setItem(NOTIF_KEY, '0'); } catch (e) {} render(); return; }
  Notification.requestPermission().then(function (p) {
    if (p === 'granted') { try { localStorage.setItem(NOTIF_KEY, '1'); } catch (e) {} lastWanStatus = (inet() || {}).status || null; render(); }
    else { var m = document.getElementById('notif-msg'); if (m) { m.className = 'msg err'; m.textContent = 'The browser denied notification permission.'; } }
  });
}
var paletteOpen = false, paletteSel = 0, paletteFiltered = [];
function paletteItems() {
  var names = {}; TABS.forEach(function (t) { names[t[0]] = t[1]; });
  var items = [];
  TABS.forEach(function (t) {
    items.push({ label: names[t[0]], tab: t[0], sub: null });
    (SUBS[t[0]] || []).forEach(function (s) { items.push({ label: names[t[0]] + ' > ' + s[1], tab: t[0], sub: s[0] }); });
  });
  return items;
}
function paletteRender(q) {
  q = (q || '').toLowerCase().trim();
  var all = paletteItems();
  paletteFiltered = q ? all.filter(function (it) { return it.label.toLowerCase().indexOf(q) >= 0; }) : all;
  if (paletteSel >= paletteFiltered.length) paletteSel = paletteFiltered.length - 1;
  if (paletteSel < 0) paletteSel = 0;
  var list = document.getElementById('pal-list');
  if (!list) return;
  list.innerHTML = paletteFiltered.length ? paletteFiltered.map(function (it, i) {
    return '<button class="pal-item' + (i === paletteSel ? ' sel' : '') + '" type="button" data-pi="' + i + '">' + esc(it.label) + '</button>';
  }).join('') : '<div class="pal-empty">Nothing matches</div>';
  Array.prototype.forEach.call(list.querySelectorAll('[data-pi]'), function (b) {
    b.addEventListener('click', function () { paletteGo(+b.getAttribute('data-pi')); });
  });
  var sel = list.querySelector('.pal-item.sel');
  if (sel && sel.scrollIntoView) sel.scrollIntoView({ block: 'nearest' });
}
function paletteKey(e) {
  if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); paletteSel = Math.min(paletteSel + 1, paletteFiltered.length - 1); paletteRender(document.getElementById('pal-input').value); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); paletteSel = Math.max(paletteSel - 1, 0); paletteRender(document.getElementById('pal-input').value); }
  else if (e.key === 'Enter') { e.preventDefault(); paletteGo(paletteSel); }
}
function paletteTrap(e) {
  if (e.key !== 'Tab') return;
  var box = document.querySelector('#hgconsole-palette .pal-box');
  if (!box) return;
  var f = Array.prototype.filter.call(box.querySelectorAll('input, button'), function (el) { return !el.disabled && el.offsetParent !== null; });
  if (!f.length) return;
  var first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function openPalette() {
  if (paletteOpen) return;
  paletteOpen = true; paletteSel = 0;
  var ov = document.createElement('div');
  ov.id = 'hgconsole-palette';
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Find page');
  ov.innerHTML = '<div class="pal-box"><input class="pal-input" id="pal-input" type="text" placeholder="Find page…" autocomplete="off" spellcheck="false" aria-label="Find page"><div class="pal-list" id="pal-list"></div></div>';
  document.body.appendChild(ov);
  ov.addEventListener('click', function (e) { if (e.target === ov) closePalette(); });
  ov.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
    else paletteTrap(e);
  });
  var inp = document.getElementById('pal-input');
  inp.addEventListener('input', function () { paletteSel = 0; paletteRender(inp.value); });
  inp.addEventListener('keydown', paletteKey);
  paletteRender('');
  inp.focus();
}
function closePalette() {
  paletteOpen = false;
  var ov = document.getElementById('hgconsole-palette');
  if (ov) ov.remove();
  var b = document.getElementById('btn-palette');
  if (b) b.focus();
}
function paletteGo(i) {
  var it = paletteFiltered[i];
  if (!it) return;
  closePalette();
  switchTab(it.tab);
  if (it.sub) switchSub(it.tab, it.sub);
}
var PILL_ID = 'hgconsole-pill';
function makePill(doc) {
  if (doc.getElementById(PILL_ID)) return;
  var b = doc.createElement('button');
  b.id = PILL_ID;
  b.textContent = 'Open Console';
  b.title = 'Open HG8245H5 Console';
  b.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:2147483647;background:#35d07f;color:#06281a;border:none;border-radius:99px;padding:12px 20px;font:600 15px sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.4)';
  b.addEventListener('click', function () {
    try { sessionStorage.removeItem(OFF_KEY); } catch (e) {}
    window.top.location.reload();
  });
  (doc.body && doc.body.tagName !== 'FRAMESET' ? doc.body : doc.documentElement).appendChild(b);
}
function pillToEnable(tries) {
  tries = tries || 0;
  if (document.body && document.body.tagName !== 'FRAMESET') makePill(document);
  try {
    for (var i = 0; i < window.frames.length; i++) {
      try {
        var fdoc = window.frames[i].document;
        if (!fdoc || !fdoc.body || fdoc.body.tagName === 'FRAMESET') continue;
        var href = '';
        try { href = fdoc.location.href; } catch (e) {}
        if (href === 'about:blank') continue;
        makePill(fdoc);
      } catch (e) {}
    }
  } catch (e) {}
  if (tries < 54) setTimeout(function () { pillToEnable(tries + 1); }, tries < 30 ? 500 : 5000);
}
function injectCss() {
  var st = document.createElement('style');
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
}
var TAB_V1 = { ringkasan: 'overview', diagnosis: 'diagnostics', lanjut: 'advanced', jaringan: 'network', sistem: 'system', bantuan: 'help' };
var SUB_V1 = { koneksi: 'conn', sewa: 'lease', waktu: 'time', akun: 'accounts', ahli: 'expert', tentang: 'about', sinyal: 'signal' };
function migrateV1() {
  // One pass: copy v1 keys to v2 keys and remap tab names. Corrupt entries never break boot.
  ['tab', 'sub', 'nav', 'theme', 'dns-orig', 'devlabels', 'profiles', 'avail', 'notif', 'speedhist', 'speedlocal'].forEach(function (k) {
    try {
      if (!localStorage.getItem('hgconsole-' + k)) {
        var v = localStorage.getItem('hgkonsol-' + k);
        if (v) localStorage.setItem('hgconsole-' + k, v);
      }
      localStorage.removeItem('hgkonsol-' + k);
    } catch (e) {}
  });
  try {
    if (!sessionStorage.getItem('hgconsole')) {
      var w = sessionStorage.getItem('hgkonsol');
      if (w) sessionStorage.setItem('hgconsole', w);
    }
    sessionStorage.removeItem('hgkonsol');
  } catch (e) {}
  try {
    var t = localStorage.getItem('hgconsole-tab');
    if (t && TAB_V1[t]) localStorage.setItem('hgconsole-tab', TAB_V1[t]);
  } catch (e) {}
  try {
    var s = localStorage.getItem('hgconsole-sub');
    if (s) {
      var o = JSON.parse(s);
      if (plainObj(o)) {
        var out = {};
        Object.keys(o).forEach(function (k) { out[TAB_V1[k] || k] = SUB_V1[o[k]] || o[k]; });
        localStorage.setItem('hgconsole-sub', JSON.stringify(out));
      }
    }
  } catch (e) {}
  try {
    var n = localStorage.getItem('hgconsole-nav');
    if (n) {
      var p = JSON.parse(n);
      if (plainObj(p)) {
        var out2 = {};
        Object.keys(p).forEach(function (k) { out2[TAB_V1[k] || k] = p[k]; });
        localStorage.setItem('hgconsole-nav', JSON.stringify(out2));
      }
    }
  } catch (e) {}
}

function start() {
  var de = document.documentElement;
  if (!de) { document.addEventListener('DOMContentLoaded', start); return; }
  try { migrateV1(); } catch (e) {}
  var off = false;
  try { off = sessionStorage.getItem(OFF_KEY) === OFF_VAL; } catch (e) {}
  try {
    var lt = localStorage.getItem('hgconsole-tab');
    if (lt && TABS.some(function (t) { return t[0] === lt; })) S.tab = lt;
  } catch (e) {}
  try {
    var st = localStorage.getItem('hgconsole-sub');
    if (st) { var sp = JSON.parse(st); S.sub = plainObj(sp) ? sp : {}; }
  } catch (e) {}
  try {
    var nv = localStorage.getItem('hgconsole-nav');
    if (nv) { var np = JSON.parse(nv); S.navOpen = plainObj(np) ? np : {}; }
  } catch (e) {}
  try {
    var tl = localStorage.getItem(TACH_KEY);
    if (tl) { var tp = JSON.parse(tl); S.speedLocal = plainObj(tp) ? tp : null; }
  } catch (e) {}
  try { applyThemePref(themePref()); } catch (e) { document.documentElement.setAttribute('data-theme', 'dark'); }
  try {
    var mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)');
    if (mq) {
      var onSys = function () { if (themePref() === 'auto') applyThemePref('auto'); };
      if (mq.addEventListener) mq.addEventListener('change', onSys);
      else if (mq.addListener) mq.addListener(onSys);
    }
  } catch (e) {}
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === 'k' || e.key === 'K')) {
      if (!document.getElementById('hgconsole')) return;
      e.preventDefault();
      if (paletteOpen) closePalette(); else openPalette();
    }
  });
  if (!document.querySelector('meta[name="viewport"]')) {
    var vp = document.createElement('meta');
    vp.name = 'viewport';
    vp.content = 'width=device-width, initial-scale=1';
    (document.head || document.documentElement).appendChild(vp);
  }
  histLoad();
  availLoad();
  if (off) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { pillToEnable(0); });
    else pillToEnable(0);
    return;
  }
  var hide = document.createElement('style');
  hide.id = 'hgconsole-hide';
  hide.textContent = 'html{display:none!important}';
  (document.head || document.documentElement).appendChild(hide);
  window.addEventListener('error', function () { hide.remove(); }, { once: true });
  function go() {
    try {
      if (!document.body || document.body.tagName === 'FRAMESET') document.documentElement.innerHTML = '<head></head><body></body>';
      Array.prototype.forEach.call(document.querySelectorAll('link[rel="stylesheet"], style'), function (el) {
        if (el.id !== 'hgconsole-hide') el.remove();
      });
      document.body.removeAttribute('class');
      document.body.removeAttribute('style');
      document.documentElement.lang = 'en';
      document.title = 'HG8245H5 Console';
      injectCss();
      document.body.innerHTML = '<div id="hgconsole"></div>';
      boot(false);
    } finally {
      hide.remove();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
  else go();
}
if (typeof document !== 'undefined') start();

})();
