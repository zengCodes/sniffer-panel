// ==UserScript==
// @name         ⚡接口抓包面板｜网络请求监控·JSON查看器
// @namespace    sniffer-panel
// @version      0.1.14
// @author       sniffer-panel
// @description  🔎 大 JSON 也能秒搜:30MB+ 响应体 Ctrl+F 直接搜,支持正则 / 仅键 / 仅值,结果带 JSONPath 逐个跳转 ｜ 🌳 JSON 树逐层展开、双击复制 ｜ 🔍 fetch / XHR / SSE 全量捕获 ｜ 📦 一键导出 JSON ｜ 🛡️ 纯本地不上传 ｜ ⚡ 右下角一键打开,不用开 DevTools,任意网站装上即用。
// @license      MIT
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAASPElEQVR42q2beXAcV53HP++97p5LGsmynMOW4tjO+srauTeGEIdiCSaYI14cwrLsYgKhKMiGLAS8xcJWYKGSFMuRcNfmAkIuDHYSHI4Y1g44UJsEh7WTOGtLsS3ZsolPaTRX93tv/5hDo9H0TI+gq1SSZl53v9/v/X7f3y1ofAlAAhpg0aJFZxcKZpUxeqW1dgnYXrCetcIKUVkOpb8nLmsBLCCw1iKqC2z1HrDldRP3W1v7rNqH2prPJj1DAEUQR5WSL0kpn3Jd+YuXX355X3mBAkzNA2j09Moly4uZP3/RxcYEN2ltVgtBty3vtPK7+pA6yoUQU9a0umoZVPt37bPq10z+XiAECCErTD2plNwspfO1wcGXn62njRrOTCF+xYoVCdeNfVnr4C5gubU2bowxgKkntp4BYX+3IrzRfWHvmiCeMuGiIjEWrCk9k0Rp7+b6np6ensWLF20bHh72yzTaRhIgATN//tKztM5vAC7RWlshMNYiS+8Wkzb+lzj9sPX1n09WoWhCVT5tKaUUIJ5Ryq4dHBw8UCsJopb4c845p8/3zVZr7QJjjC+EcMPENEwCSoJCQxFuhwFRJKexVIhGa30ppQsMeJ56/d69e4crNMsyE8SKFSsSvq8frSXeWkvlp9lljMFa25D4VqrQDvFhaxupUR2TXWO0b61dUCjoR/v6ViQqdKsyDmilvK+AuLqW+GYnXf9ZsxOoX9emKIc+vxVW1F3KWusrpfqkzKRPnTr5BKAEwNln/9V5xgQ7jDFGCCGttSIK8VE22uj/dsCx2clHwaQ6a2EBI6WUUjoX7Nu354+yJMLBeiFEZY2ovbkeiNq9aoloFxyjiHejNY1Ut7ym6kAYE6wHEAsWLOgvFvWLQEetd9EIgdsR3UYnXQ9c7eh5BeiagWYUibEVpwEysZizVAaBXS2E6LDWmkbEtwtcFc7Xb6YZgIWdWCOimqlQRCkTZTXoCAK72rHWXlHmim12avUPbnXCje5tptdh3zUiqBkzW2FELa/AXiGtNUsqJqFdM1TL8bDftaozHfSfxgmH7rvmXgFWWMsSKYTopcbNC+NiPcjUflYvDdNB/hAHpiUjWqljEzUAbK+0thQPRNX7Zm5rI8Ib3dfOSYatbSLeLf2HmmhVORMhazha17ua0xXFKCfUDODqI8OpEWFjaQuXrlKQ05TTUUzONMXwz2JYO/5JM5Vxomy4nqvt6Ot0rlYBUiu3O4q5rITTMqqr2yqim853JdWzVRWMat/rnbJGkWE0d7tGAhqhf6MHSymnODthxE617RZZStvgOgpjwRgQwoA1GGvK/4tQkA0jTEpZjUZD4oCGe3TaMUlSSnzfR2tNLBYL5XwjxPdcRWA9pBNjZtrlxLihOyHxXBgdD8jmLdYGuKqA1j5ag5ThJrZ+v9lsllgsNkVVwxwuWxYBJ4ouVojP5/PMmjWLVCrFgQMHcF23ZcAkhCWeSOLrOOfN91i5zOPhrTmuutDhY1d7xD3L8bEY/3fQsnWn5qldcU5lingyS6FYRErZUjKNtSxZvJih4WHy+TyO47RUDVEGAZVOd98MdIia9G4jwDPGoJTinrvv4k1XXsnDDz+C4zhTTkdMJOdwJHiJLro7O/j4Wo9/e0+CHzxZ4KqLHT7/foeZCU0qBrN74Nx5ktUXK16/3GE85zB0wkMJS7FYnLKfyv9KKQqFAnPmzOGxRzeRTCZ58sktJBKJKerQIJgTYDOyAgZh6G+tRSnF2NgY161bx99cfDH3//CH+EFQxYNGjpISFifWxdlnJLj7X1yuvzbGzd8ZZ95pcOO7HcZHA8YLkCtqir4BYUEK5p8u+eS7PN5+qYcTS9PZkZpETC0WWGuJx+MMDQ3x+OM/5f3r1nH55ZczOjqKUipavNDXd9YIiDPKwZBoBBqFQoHTTz+dxzZt5LnnnuO6D15PV1cXvu+X1gmB6zgTEmAN8WSauWekuOtGj3mLBPdtCPjpMz4bPhtjfCwABI6CWKfk2FHY+LRh686AIycMnitIJwVDr2pOjCuy4yfIF4olAC1fvu8D4LouxWKRnp4eHtu0ib1797Duug9Mwaip5kcIsIdlI/Cr5biUklwux9veupqenh7uuvseHMchl8uxfPlyNjzyCAvmzSOfz1clIhbzEDLGp97pMG+u5eRBwwPbfG55t4spBgQaUh0SHJcvP6RZ84UCT+/WXL1C8d0b4jz0yTjf/ajH5v9I8NZLJFZ24KoJK5TJZLhm7Vq+d9+9eJ6H53kcPHiQH9x/P5dd9louuvBCMpnMJPyYilO24gfIpg6G1ppUKsWqVavYsWMHO55/nmQqiZSSm268kf7+fsbHxye9LJFIoi04CgJP8NNnDP29gnMXQL5g6Trd5fe7Bas/m2XnPs23Pupxzycc1l4B80/TxFwfTwV0xQ3r3+lw1iwX6cShBsFz+Rx/+4Y38I/v/QfGxsZIpVL87Oc/J5vNceUb30gQBFFiAWQpD0Kobc0XCvT397No4UJ+89vfks/nKeQLXHTRRbzmNSu448472bN3bxl4NEI6zOh0Wftaj83PGpxOxa+eD1jzGoXolnjxGLd/P+Bj38rx0be63Lfe46/7DOOnNONjllzRonUJo8bGLT09lmte5xDYGEoJtNakOzv5yU828sTPfsa7rrmG3t5ehBAcOHCAnbt2cemKS+lIpaYwYbJfQCUWaJ769otF5s+bRzwR53937kQpRdH3uWLlSsbGxvjVr39NR0cHxhgEoK3L2acJPvNPHjtfMXzl2z6nspKeLsXDmw1vu6XAC/sNm/49wZrLYfykT7ZgUAocAQJLxR45EqyvufICwYxOFyGdqhoEgWbTpkeZM2cOy5cto1gsUiwW2bXrBc7q72dmby9BEDTMKFVUwFomB0ONHAZjDLNnz8Yv+oyMHEaUAe/cpUsYHBzk8OHDVX9AyhJPz5uvSM/QfPMjHtt3BbxyxPC5+4s8+puAD7/F4fs3e8zsCBg9oSdt0JTLnFaA1RaLoVCwnNUL/b0Cg4MQJQJi8Ri7XniBXDbLkiWL0SWxYf/+/SSTSXp6egjKlqrZ5YQlQGu5lU534gc+uVwOIQSe59HT08OhkRGKxSLxeBytNVYIlJLMTEv8jGDhuYJPX+vyjcd97v2MC44FIWFM48UFXkKCtmU7LKiWia2hkpy2WGTKMvc0wY49ElXel6MUp06eYiyTYdasWVXRHh0dRQhJMpGIFLY7zTysKnBYkEJWzVDV1is16T5joDMluPfJIhu2ByTjlkxWoK3k8/caYsLSmTR0JQUdMUEyDglPkPAEMRdcp/SjMGUPT5D3Lb61jOdBKYH1a0rnorzPmtq6VKXap67zHcKyU06UQsSp0VFisRgdnZ1YW/LOjh47xplnnlk9fSEESkImZ1l/rctlyxTDrxq2PGfZPWyZPVMyNKI5eNRQ8C3ZgiFXMPhaYJGlwEhbrBDoQGMBJUtpfNexvDoqiTmQLZZLWVozY0Y36XQnh48cgVKWk5k9M9FaMzY2VjXLzSJDJyyfbq3FGoOUioOHDuI4Dn19c3j++ecxxrBz5y6u/+AH6O/vY2BgkGQiARgCbckVYOFcw8JlCmEFw8c0b3+t5LROoMuBUQ2+KRWzNWgjCLTF16C1QFsHhEAKcCUkYpJrv1TkwGGNFFTjkuXLlhOPJ3jhxRdRSqG1ZsGC+YyOnuL48eM4ZeesWa6gKUIYa/E8l8HBV8hkMlxw/vkYY3A9j63btuG6Lm+56ipyuRxSKYyxSGF4do8BR/KjjZpP35dnzyHL9f8Z8KZ/9bn1O0XGM6UkdGbckC9qtA6QwhB3DKm4oSthSccNqZihI2EZetWw95CPI0qSobXG8zzWXH01+/btZ+fOXbiuSzKZ5Lxly9g7MMjx48dxXbdFpGuRVdxp4DCUvLoYBw4c4MWXXuKKlStJp9PEPI8dO3bw31u38s833MAF55/P+Pg4CImkyJ6Dmo1bDN98POCW9ybo74W7P+bwpQ8pBg9Z3n5LgR2vQMfMUk5AW4G1JZ3XgSEoS4XvAzHJUy8G/OmEj7U+UjqMjo5yzTVrefObV/HgQw9x/PgJtNYsWriQhYsWsX3705M808a5DiZLQFgxUylFNpdj8+YnWLp0CZdf/rqqm/nVr93B7373+5oXCHRQ5GQm4FN3FfjIWxxWXQlKGp7bG3DeIvivTzp8eLXDui/lue8JQ6rHwXPBDzQWi5ACRKmdx3EthSw8uM1H2iI6MGUXVuD7ARs2/JgHHnyQdLqTfD7PmjVXo4OALVu24HketkEQVesHAIjZs/tHhJgIhhpZA9/36e7u5rFNGxkZGeHav39PVecKhULVHzfGYowmmUwgnA6+9/E4r7tMcNeDmmcHLN+5STF6QpOeqdg9KPnINwqcMwe++D6HWb0GM24o+GCtJLCQnunw9UcCbvtRFmXG8ANTPZhCoYDWmmQySTabZfGiRWza+GN++cst3HDjjXSWATskiWLLpB1WnZ1dN5cLo2FNU3iey5EjfwJg3br3kcvl2L79aZLJJK7rTgqLhRDoIEAIyYtDkqvOV1y0WPHVDT6XnOPQdzqMnrT09cK1V8T4n5cNtz7scyoj6J+l6O2WuHFJLK345XbNLQ/4oLMUin7VqbHW4jhOKeIrY9Ltt91KX18/n1q/nmPHjlX1v1lxRAgyYvbsvhFrOWOCK+GNSb7vc+89dzOrt5d3rPm7hhXjygulAJxOzl8Q595PJ3huJ3xzc55HPxejmPXxffA8RaxT8cfdmm9vDtg9pOmbJTh3bskCPLBVc3J0nGIhixByiqmWUpLNZjl36VI2bfwxX/nqHdxx553MmDGj6hk2ycYK4HAkBlSYUPSLdKW7SKWSjIyUXGBjzKTiyYQLbXEUoDqY0xvntuuSPPFMgKs0X/yQi8lq/KDk/MVTAlKK4jHYsF1z64+KHB8zxGSWbHYcKVXLAmp/Xx/DBw9GzQhPZgCIMyp182Y1PiEEQRBUzVCzMvbEKYFUCaQTZ+WyBH8Y8HnzhYpPrPVIxyzWCE5mLQOH4endht/s0hw4UiCbzZDLFRBStqz7VzAhFotFrQ9UMUDMnt0/AkRiQEXsGpWmwkpYFd9eKYUWMWZ0xskWJb1diu4UWCsYzVmOndLkCgHCFtB+rpqKq09tR2mri1A4qTLAaacUXp8tilIlKiUwJIE2QJbjJ3K4juLwnxSHrCgFO1gEGmE02pSks9aNjVINjlLRmnpI4EzuuW2eHG3VmNSqQaLUxlqy+RBMZJ2odHzKUkjdQPXaqSa3czWsDrcqStY3PEQpVE5NtYtp9RlF7SaL2oMkp9N80G6tP0otP6wps9V+mklfFGlwonA2rMTUqmLbTDIa1e3+nMas6bTuTaoOR+nHjdrg2OjUojKmVWW41UG014JTJwHtdmS1alJudtrTbZmNstdGzA5rwZMgdFhpLCpnG5WzozRRtDrZsIatZo1cbTJRS+BoTT2zrb6dv1TbS5SOryig3Kh/KOQdtjxkcVQCL5UqkyUGNGpEitKu1s7ESJRO0+mO3DSThhq6yvSKl6QQbCsnVkUz+xrFvrdqtmpkpyubjtLZFbW5OoIvIQAhpdwmEwlvs7U2I8rTRo28sL9kV2eYsxImvu10jEUZvSmLvwQyiYS3WQ4MDAwJIR6veKVRzV2YdITpXhTRbIex7Q5n1azTQgiklI8PDAwMydIX6vaaGNm26spqhfhhHl2zyC2sHTcM7FrhT4gk2crMgOep2ytjc2ps7ORIOt01Uwi5whgTVMbpwtpf2mmtizjOErlnsNb/CDO/YS01QKCUcqTkG0NDQ/cBqjI+pqS068H+oTxd5UcNLqbb/zvd/sNmzdvNwRpfSulaa/8gpVhfmSatDBHa4eHhXDIZewcwIMQEE6IEQVEdk2Zi2yyynE6ned07/TJNA0ol3jE8PJyr0D1lcPLMM+efBYUNIC4xxtjytKgERLuOSqOCZC2ItQLEZsOZEcBz0uCkEDwDsbUjI5MHJ1XdDTKTOXGyu7vrfhCdIC6VsjpFZurnblu5p1HEu50gqRHy1zHXCiEqe5RCCClKJfuvKyXee+jQ/mP188NNh6f7++dfrLV/kzFmNdDdanYnyhhNFEdqusFSXfh+Ugix2XXl14aGhkKHp8PeMGl8fu7cuWcHgVmltVlpLUuAXrBeI/e5BnRqRuhbdZ9PbKV5nsGGbVuAKArBUeAlpeRTjiN/sX///n20GJ//f+phmCA6CaHQAAAAAElFTkSuQmCC
// @homepageURL  https://github.com/zengCodes/sniffer-panel
// @supportURL   https://github.com/zengCodes/sniffer-panel/issues
// @downloadURL  https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/dist/sniffer-panel.user.js
// @updateURL    https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/dist/sniffer-panel.user.js
// @match        *://*/*
// @tag          网络抓包
// @tag          抓包工具
// @tag          网络请求
// @tag          接口调试
// @tag          JSON查看
// @tag          JSON搜索
// @tag          开发者工具
// @tag          fetch
// @tag          XHR
// @grant        none
// @run-at       document-start
// @noframes
// ==/UserScript==

(function() {
	"use strict";
	var BUFFER_MAX = 300;
	var buffer = [];
	function debugEnabled() {
		try {
			return localStorage.getItem("__debug_enabled__") === "1";
		} catch {
			return false;
		}
	}
	function toErrInfo(e) {
		if (e instanceof Error) return {
			message: e.message,
			stack: e.stack
		};
		return { message: String(e) };
	}
	function emit$2(entry) {
		buffer.push(entry);
		if (buffer.length > BUFFER_MAX) buffer.shift();
		if (entry.level === "error" || debugEnabled()) {
			const args = [
				"[sniffer-panel]",
				`${entry.category}/${entry.action}`,
				entry.ctx ?? "",
				entry.err ?? ""
			];
			console[entry.level](...args);
		}
	}
	var logger = {
		debug(category, action, ctx) {
			emit$2({
				t: Date.now(),
				level: "debug",
				category,
				action,
				ctx
			});
		},
		info(category, action, ctx) {
			emit$2({
				t: Date.now(),
				level: "info",
				category,
				action,
				ctx
			});
		},
		warn(category, action, ctx) {
			emit$2({
				t: Date.now(),
				level: "warn",
				category,
				action,
				ctx
			});
		},
		error(category, action, ctx, e) {
			emit$2({
				t: Date.now(),
				level: "error",
				category,
				action,
				ctx,
				err: toErrInfo(e)
			});
		}
	};
	function downloadLogs() {
		const text = JSON.stringify({
			exportedAt: new Date().toISOString(),
			href: location.href,
			userAgent: navigator.userAgent,
			debugEnabled: debugEnabled(),
			bufferMax: BUFFER_MAX,
			entries: buffer
		}, null, 2);
		const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
		const a = document.createElement("a");
		a.href = url;
		a.download = `sniffer-panel-debug-${Date.now()}.json`;
		a.click();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	}
	function initDebug() {
		const w = window;
		w.__SNIFFER_PANEL_EXPORT_LOGS__ = () => {
			logger.info("debug", "export-logs", { count: buffer.length });
			downloadLogs();
		};
		window.addEventListener("error", (e) => {
			logger.error("page", "uncaught-error", {
				filename: e.filename,
				line: e.lineno
			}, e.error ?? e.message);
		});
		window.addEventListener("unhandledrejection", (e) => {
			logger.error("page", "unhandled-rejection", void 0, e.reason);
		});
	}
	var AJAX_TYPE = {
		XHR: "xhr",
		FETCH: "fetch"
	};
	var CYCLE_SCHEDULER = Symbol("CycleScheduler");
	var CycleScheduler = class {
		req = {};
		resp = {};
		constructor({ req = {} } = {}) {
			this.req = req;
		}
		async execute(request, fnList) {
			let result = request;
			for (const fn of fnList) {
				const newResult = await fn(result);
				if (newResult) result = newResult;
			}
			return result;
		}
	};
	Object.getOwnPropertyDescriptor.bind(Object);
	var getType = Object.prototype.toString.call.bind(Object.prototype.toString);
	var resolveUrl = (url = "") => new URL(url, document.baseURI).toString();
	var getProxyValue = (target, prop) => {
		const value = Reflect.get(target, prop);
		if (typeof value !== "function") return value;
		return function(...args) {
			return Reflect.apply(value, target, args);
		};
	};
	var copyNativePropsAndPrototype = ({ source, target, prototype }) => {
		Object.keys(source).forEach((key) => {
			target[key] = source[key];
		});
		target.prototype = prototype;
	};
	var XhrInterceptor = class {
		nativeXhr = window.XMLHttpRequest;
		nativeXhrPrototype = window.XMLHttpRequest.prototype;
		hooks = [];
		xhrContructorKeys = {
			UNSENT: this.nativeXhr.UNSENT,
			OPENED: this.nativeXhr.OPENED,
			HEADERS_RECEIVED: this.nativeXhr.HEADERS_RECEIVED,
			LOADING: this.nativeXhr.LOADING,
			DONE: this.nativeXhr.DONE
		};
		xhrResponseEvents = [
			"readystatechange",
			"load",
			"loadend"
		];
		xhrAssignedMethodOverrides = new WeakMap();
		xhrInstanceAttr = [
			"response",
			"responseText",
			"responseXML",
			"status",
			"statusText"
		];
		xhrInstanceAttrHandler = this.xhrInstanceAttr.reduce((acc, attr) => {
			acc[attr] = function(target) {
				const hooker = target[CYCLE_SCHEDULER];
				return hooker.xhrAlreadyReturned ? hooker.resp[attr] : target[attr];
			};
			return acc;
		}, {});
		xhrMethodsHandler = {
			open: function(self, target) {
				return function(...args) {
					const hooker = target[CYCLE_SCHEDULER];
					hooker.xhrReset();
					hooker.req = {
						type: AJAX_TYPE.XHR,
						method: args[0] || "GET",
						url: resolveUrl(args[1]),
						headers: new Headers(),
						data: null,
						response: () => {}
					};
					hooker.xhrOpenRestArgs = args.slice(2);
					self.nativeXhrPrototype.open.apply(target, [
						hooker.req.method,
						hooker.req.url,
						...hooker.xhrOpenRestArgs || []
					]);
				};
			},
			send: function(self, target) {
				return async function(body) {
					const hooker = target[CYCLE_SCHEDULER];
					hooker.req.data = body ?? null;
					hooker.req.responseType = target.responseType;
					hooker.req.withCredentials = target.withCredentials;
					hooker.req.timeout = target.timeout;
					hooker.req.headers = new Headers(hooker.xhrSetRequestHeadersAfterOpen);
					const oldRequest = hooker.req;
					let newRequest = {
						...hooker.req,
						headers: new Headers(hooker.req.headers)
					};
					try {
						newRequest = await hooker.execute(newRequest, self.hooks);
					} catch (error) {
						console.warn("[AjaxInterceptor] Error in xhr request hooks:", error);
					}
					hooker.req = newRequest;
					if (target.readyState !== self.xhrContructorKeys.OPENED && target.readyState !== self.xhrContructorKeys.UNSENT) return;
					const needReopen = oldRequest.method !== newRequest.method || oldRequest.url !== newRequest.url;
					const headersChanged = !self.headersEqual(oldRequest.headers, newRequest.headers);
					const shouldReopen = needReopen || headersChanged;
					if (shouldReopen) self.nativeXhrPrototype.open.apply(target, [
						hooker.req.method,
						hooker.req.url,
						...hooker.xhrOpenRestArgs || []
					]);
					for (const prop of [
						"responseType",
						"withCredentials",
						"timeout"
					]) if (newRequest[prop] !== oldRequest[prop]) target[prop] = newRequest[prop];
					if (shouldReopen) hooker.req.headers.forEach((val, key) => {
						target.setRequestHeader(key, val);
					});
					self.nativeXhrPrototype.send.apply(target, [hooker.req.data]);
				};
			},
			setRequestHeader: function(self, target) {
				return function(name, value) {
					const hooker = target[CYCLE_SCHEDULER];
					self.nativeXhrPrototype.setRequestHeader.apply(target, [name, value]);
					hooker.xhrSetRequestHeadersAfterOpen.append(name, value);
				};
			},
			addEventListener: function(self, target, receiver) {
				return function(type, listener, ...args) {
					const isResponseEvent = self.xhrResponseEvents.includes(type);
					const hooker = target[CYCLE_SCHEDULER];
					const capture = self.getCaptureOption(args[0]);
					const newListener = async function(...args) {
						if (isResponseEvent && target.readyState === 4) await self.responseProcessor(target);
						if (typeof listener === "function") {
							Reflect.apply(listener, receiver, args);
							return;
						}
						const [event] = args;
						listener.handleEvent?.(event);
					};
					hooker.saveWrappedEventListener(type, capture, listener, newListener);
					target.addEventListener(type, newListener, ...args);
				};
			},
			removeEventListener: function(self, target) {
				return function(type, listener, options) {
					if (!listener) return self.nativeXhrPrototype.removeEventListener.apply(target, [
						type,
						listener,
						options
					]);
					const hooker = target[CYCLE_SCHEDULER];
					const capture = self.getCaptureOption(options);
					const wrappedListener = hooker.getWrappedEventListener(type, capture, listener) || listener;
					self.nativeXhrPrototype.removeEventListener.apply(target, [
						type,
						wrappedListener,
						options
					]);
				};
			}
		};
		constructor() {}
		inject() {
			window.XMLHttpRequest = this._generateProxyXMLHttpRequest();
		}
		uninject() {
			window.XMLHttpRequest = this.nativeXhr;
		}
		parseHeaders(obj) {
			const headers = {};
			if (!obj) return headers;
			const mergeHeader = (key, value) => {
				const lkey = key.toLowerCase();
				headers[lkey] = lkey in headers ? `${headers[lkey]}, ${value}` : value;
			};
			const type = getType(obj);
			if (type === "[object String]") {
				const str = obj;
				for (const line of str.trim().split(/[\r\n]+/)) {
					const colonIndex = line.indexOf(":");
					if (colonIndex === -1) continue;
					const header = line.slice(0, colonIndex).trim();
					const value = line.slice(colonIndex + 1).trim();
					if (!header) continue;
					mergeHeader(header, value);
				}
			} else if (type === "[object Headers]") obj.forEach((val, key) => {
				mergeHeader(key, val);
			});
			else if (type === "[object Object]") {
				const record = obj;
				for (const [key, val] of Object.entries(record)) if (val != null) mergeHeader(key, String(val));
			}
			return headers;
		}
		async responseProcessor(target) {
			const hooker = target[CYCLE_SCHEDULER];
			if (hooker.xhrAlreadyReturned) return;
			hooker.xhrAlreadyReturned = true;
			let responseText;
			if (target.responseType === "" || target.responseType === "text") try {
				responseText = target.responseText;
			} catch (_error) {}
			let responseXML;
			try {
				responseXML = target.responseXML;
			} catch (_error) {}
			hooker.resp = {
				status: target.status,
				statusText: target.statusText,
				response: target.response,
				responseText,
				responseXML,
				headers: new Headers(this.parseHeaders(target.getAllResponseHeaders())),
				finalUrl: target.responseURL || ""
			};
			try {
				await hooker.req.response(hooker.resp);
			} catch (error) {
				console.warn("[AjaxInterceptor] Error in xhr response callback:", error);
			}
		}
		headersEqual(a, b) {
			if (a === b) return true;
			const toSortedString = (h) => {
				const arr = [];
				h.forEach((v, k) => arr.push(`${k}: ${v}`));
				return arr.sort().toString();
			};
			return toSortedString(a) === toSortedString(b);
		}
		getAssignedMethodOverride(target, attr) {
			return this.xhrAssignedMethodOverrides.get(target)?.[attr];
		}
		setAssignedMethodOverride(target, attr, value) {
			let targetOverrides = this.xhrAssignedMethodOverrides.get(target);
			if (!targetOverrides) {
				targetOverrides = {};
				this.xhrAssignedMethodOverrides.set(target, targetOverrides);
			}
			targetOverrides[attr] = value;
		}
		getCaptureOption(options) {
			if (typeof options === "boolean") return options;
			return !!options?.capture;
		}
		getAttrHandler(target, attr, receiver) {
			const assignedMethodOverride = this.getAssignedMethodOverride(target, attr);
			if (assignedMethodOverride !== void 0) return assignedMethodOverride;
			if (this.xhrInstanceAttr.includes(attr)) return this.xhrInstanceAttrHandler[attr](target);
			if (this.xhrMethodsHandler[attr]) return this.xhrMethodsHandler[attr](this, target, receiver);
			return null;
		}
		_generateProxyXMLHttpRequest() {
			const self = this;
			function proxyXhr() {
				const xhr = new self.nativeXhr();
				xhr[CYCLE_SCHEDULER] = new XhrCycleScheduler();
				return new Proxy(xhr, {
					get(target, prop, receiver) {
						return self.getAttrHandler(target, prop, receiver) ?? getProxyValue(target, prop);
					},
					set(target, prop, value, receiver) {
						if (self.xhrMethodsHandler[prop]) self.setAssignedMethodOverride(target, prop, value);
						if (typeof value === "function" && prop.startsWith("on")) {
							const isResponseEvent = self.xhrResponseEvents.includes(prop.replace(/^on/, ""));
							const fn = async function(...args) {
								if (isResponseEvent && target.readyState === 4) await self.responseProcessor(target);
								Reflect.apply(value, receiver, args);
							};
							return Reflect.set(target, prop, fn);
						}
						return Reflect.set(target, prop, value);
					}
				});
			}
			copyNativePropsAndPrototype({
				source: self.nativeXhr,
				target: proxyXhr,
				prototype: this.nativeXhrPrototype
			});
			return proxyXhr;
		}
	};
	var XhrCycleScheduler = class extends CycleScheduler {
		xhrAlreadyReturned = false;
		xhrOpenRestArgs = [];
		xhrSetRequestHeadersAfterOpen = new Headers();
		xhrWrappedEventListeners = new Map();
		getListenerBucket(type) {
			if (!this.xhrWrappedEventListeners.has(type)) this.xhrWrappedEventListeners.set(type, {
				captureTrue: new WeakMap(),
				captureFalse: new WeakMap()
			});
			return this.xhrWrappedEventListeners.get(type);
		}
		saveWrappedEventListener(type, capture, original, wrapped) {
			const bucket = this.getListenerBucket(type);
			(capture ? bucket.captureTrue : bucket.captureFalse).set(original, wrapped);
		}
		getWrappedEventListener(type, capture, original) {
			const bucket = this.xhrWrappedEventListeners.get(type);
			if (!bucket) return null;
			return (capture ? bucket.captureTrue : bucket.captureFalse).get(original) ?? null;
		}
		xhrReset() {
			this.req = {};
			this.resp = {};
			this.xhrOpenRestArgs = [];
			this.xhrSetRequestHeadersAfterOpen = new Headers();
			this.xhrAlreadyReturned = false;
			this.xhrWrappedEventListeners.clear();
		}
		constructor({ req = {} } = {}) {
			super({ req });
		}
	};
	var FetchCycleScheduler = class extends CycleScheduler {
		constructor({ req = {} } = {}) {
			super({ req });
		}
	};
	var FetchInterceptor = class {
		nativeFetch = window.fetch;
		nativeFetchPrototype = this.nativeFetch.prototype;
		hooks = [];
		fetchInstanceAttr = [
			"status",
			"statusText",
			"ok",
			"headers",
			"redirected"
		];
		fetchInstanceAttrHandler = this.fetchInstanceAttr.reduce((acc, attr) => {
			acc[attr] = function(self, target) {
				return target[CYCLE_SCHEDULER].resp[attr];
			};
			return acc;
		}, {});
		fetchMethods = [
			"json",
			"formData",
			"blob",
			"arrayBuffer",
			"text"
		];
		fetchMethodsHandler = this.fetchMethods.reduce((acc, methodName) => {
			acc[methodName] = function(self, target) {
				return async function(...args) {
					return target[CYCLE_SCHEDULER].resp[methodName];
				};
			};
			return acc;
		}, {});
		constructor() {}
		inject() {
			window.fetch = this._generateProxyFetch();
		}
		uninject() {
			window.fetch = this.nativeFetch;
		}
		getAttrHandler(target, attr) {
			if (this.fetchInstanceAttr.includes(attr)) return this.fetchInstanceAttrHandler[attr](this, target);
			if (this.fetchMethodsHandler[attr]) return this.fetchMethodsHandler[attr](this, target);
			return null;
		}
		normalizeRequest(req) {
			let url = "";
			let method = null;
			let headers = null;
			let data = null;
			if (typeof req === "string") url = resolveUrl(req);
			else if (req instanceof URL) url = resolveUrl(req);
			else {
				url = resolveUrl(req.url);
				method = req.method ?? null;
				headers = req.headers ?? null;
				data = req.body ?? null;
			}
			return {
				url,
				method,
				headers,
				data
			};
		}
		resolveRequest(req, newRequest, sourceMap) {
			const resolvedOriginalUrl = typeof req === "string" ? resolveUrl(req) : req instanceof URL ? req.href : req.url;
			const urlChanged = newRequest.url !== resolvedOriginalUrl;
			if (typeof req === "string") return urlChanged ? newRequest.url : req;
			if (req instanceof URL) return urlChanged ? new URL(newRequest.url) : req;
			if (req instanceof Request) {
				if (urlChanged || sourceMap.method === "request" && newRequest.method !== req.method || sourceMap.headers === "request" && newRequest.headers !== req.headers || sourceMap.data === "request" && newRequest.data !== req.body) {
					const methodChanged = sourceMap.method === "request" && newRequest.method !== req.method;
					const headersChanged = sourceMap.headers === "request" && newRequest.headers !== req.headers;
					const bodyChanged = sourceMap.data === "request" && newRequest.data !== req.body;
					return new Request(urlChanged ? newRequest.url : req, {
						...methodChanged && { method: newRequest.method },
						...headersChanged && { headers: newRequest.headers },
						...bodyChanged && { body: newRequest.data }
					});
				}
				return req;
			}
			return req;
		}
		resolveOptions({ options, newRequest, sourceMap }) {
			const { method: _, headers: __, body: ___, ...rest } = options || {};
			const resolved = { ...rest };
			if (sourceMap.method === "options" || sourceMap.method === "default" && newRequest.method !== (options?.method ?? "GET")) resolved.method = newRequest.method;
			if (sourceMap.headers === "options") resolved.headers = newRequest.headers;
			else if (sourceMap.headers === "default") {
				let isHeadersEmpty = true;
				if (newRequest.headers instanceof Headers) {
					let count = 0;
					newRequest.headers.forEach(() => {
						count++;
					});
					isHeadersEmpty = count === 0;
				} else if (newRequest.headers) isHeadersEmpty = Object.keys(newRequest.headers).length === 0;
				if (!isHeadersEmpty) resolved.headers = newRequest.headers;
			}
			if (sourceMap.data === "options" || sourceMap.data === "default" && newRequest.data !== (options?.body ?? null)) resolved.body = newRequest.data;
			if (newRequest.data instanceof ReadableStream) resolved.duplex = "half";
			return resolved;
		}
		resolveHeaders(headers) {
			if (headers instanceof Headers) return headers;
			return new Headers(headers);
		}
		resolveFetchError(error) {
			if (error instanceof Error) return error;
			return new TypeError(error);
		}
		throwIfMockError(mockError) {
			if (mockError) throw this.resolveFetchError(mockError);
		}
		isWasmRequest(url) {
			try {
				return new URL(url).pathname.endsWith(".wasm");
			} catch (_error) {
				return url.split("?")[0].endsWith(".wasm");
			}
		}
		_generateProxyFetch() {
			const self = this;
			async function proxyFetch(req, options = {}) {
				const request = self.normalizeRequest(req);
				const winFetch = self.nativeFetch;
				if (self.isWasmRequest(request.url)) return winFetch(req, options);
				const hooker = new FetchCycleScheduler();
				const sourceMap = {
					method: "default",
					headers: "default",
					data: "default"
				};
				if (req instanceof Request) {
					sourceMap.method = "request";
					sourceMap.headers = "request";
					if (req.body !== null) sourceMap.data = "request";
				}
				if (options.method !== void 0) sourceMap.method = "options";
				if (options.headers !== void 0) sourceMap.headers = "options";
				if (options.body !== void 0) sourceMap.data = "options";
				const originalRequest = {
					type: AJAX_TYPE.FETCH,
					url: request.url,
					method: options.method ?? request.method ?? "GET",
					headers: self.resolveHeaders(options.headers ?? request.headers ?? new Headers()),
					data: options.body ?? request.data ?? null,
					response: () => {}
				};
				let newRequest = originalRequest;
				try {
					newRequest = await hooker.execute(originalRequest, self.hooks);
				} catch (error) {
					console.warn("[AjaxInterceptor] Error in fetch request hooks:", error);
				}
				hooker.req = newRequest;
				const fh = await winFetch(self.resolveRequest(req, newRequest, sourceMap), self.resolveOptions({
					options,
					newRequest,
					sourceMap
				}));
				const contentType = fh.headers.get("content-type") || "";
				const isStreamResponse = contentType.includes("text/event-stream") || contentType.includes("application/stream+json") || contentType.includes("application/x-ndjson") || contentType.includes("application/jsonl") || contentType.includes("application/json-seq");
				let interceptedResponse = fh;
				if (isStreamResponse && fh.body) {
					hooker.resp = {
						status: fh.status,
						statusText: fh.statusText,
						ok: fh.ok,
						headers: fh.headers,
						finalUrl: fh.url,
						redirected: fh.redirected
					};
					try {
						await hooker.req.response(hooker.resp);
					} catch (error) {
						console.warn("[AjaxInterceptor] Error in fetch stream response callback:", error);
					}
					self.throwIfMockError(hooker.resp.mockError);
					let chunkIndex = 0;
					const { readable, writable } = new TransformStream({ async transform(chunk, controller) {
						try {
							const text = new TextDecoder().decode(chunk, { stream: true });
							let modifiedText = text;
							if (hooker.req.onStreamChunk) {
								const streamChunk = {
									text,
									raw: chunk,
									index: chunkIndex++,
									timestamp: Date.now()
								};
								const result = await hooker.req.onStreamChunk(streamChunk);
								if (typeof result === "string") modifiedText = result;
							}
							const encoder = new TextEncoder();
							controller.enqueue(encoder.encode(modifiedText));
						} catch (error) {
							controller.enqueue(chunk);
						}
					} });
					fh.body.pipeTo(writable);
					interceptedResponse = new Response(readable, {
						status: fh.status,
						statusText: fh.statusText,
						headers: fh.headers
					});
				} else if (!isStreamResponse) {
					const [json, text, arrayBuffer, blob, formData] = await Promise.allSettled([
						fh.clone().json(),
						fh.clone().text(),
						fh.clone().arrayBuffer(),
						fh.clone().blob(),
						fh.clone().formData()
					]).then((results) => results.map((result) => result.status === "fulfilled" ? result.value : null));
					hooker.resp = {
						status: fh.status,
						statusText: fh.statusText,
						ok: fh.ok,
						headers: fh.headers,
						finalUrl: fh.url,
						redirected: fh.redirected,
						json,
						text,
						arrayBuffer,
						blob,
						formData
					};
					try {
						await hooker.req.response(hooker.resp);
					} catch (error) {
						console.warn("[AjaxInterceptor] Error in fetch response callback:", error);
					}
					self.throwIfMockError(hooker.resp.mockError);
				}
				interceptedResponse[CYCLE_SCHEDULER] = hooker;
				return new Proxy(interceptedResponse, {
					get(target, prop) {
						const attrHandler = self.getAttrHandler(target, prop);
						if (attrHandler) return attrHandler;
						return getProxyValue(target, prop);
					},
					set(target, prop, value) {
						return Reflect.set(target, prop, value);
					}
				});
			}
			copyNativePropsAndPrototype({
				source: this.nativeFetch,
				target: proxyFetch,
				prototype: this.nativeFetchPrototype
			});
			return proxyFetch;
		}
	};
	var AjaxInterceptor = class AjaxInterceptor {
		xhrInterceptor;
		fetchInterceptor;
		static #instance;
		static #token = Symbol("AjaxInterceptor");
		static getInstance(options = {}) {
			if (!AjaxInterceptor.#instance) AjaxInterceptor.#instance = new AjaxInterceptor(AjaxInterceptor.#token, options);
			return AjaxInterceptor.#instance;
		}
		constructor(token, options = {}) {
			if (token !== AjaxInterceptor.#token) throw new Error("AjaxInterceptor is a singleton");
			this.xhrInterceptor = new XhrInterceptor();
			this.fetchInterceptor = new FetchInterceptor();
		}
		toggleInject(type, action) {
			switch (type) {
				case AJAX_TYPE.XHR:
					this.xhrInterceptor[action]();
					break;
				case AJAX_TYPE.FETCH:
					this.fetchInterceptor[action]();
					break;
				default:
					this.xhrInterceptor[action]();
					this.fetchInterceptor[action]();
			}
		}
		inject(type) {
			if (typeof window === "undefined") throw new Error("AjaxInterceptor requires a browser environment");
			if (!window.XMLHttpRequest) console.warn("XMLHttpRequest is not supported in this environment");
			if (!window.fetch) console.warn("Fetch API is not supported in this environment");
			this.toggleInject(type, "inject");
		}
		uninject(type) {
			this.toggleInject(type, "uninject");
		}
		hook(fn, type) {
			switch (type) {
				case AJAX_TYPE.XHR:
					this.xhrInterceptor.hooks.push(fn);
					break;
				case AJAX_TYPE.FETCH:
					this.fetchInterceptor.hooks.push(fn);
					break;
				default:
					this.xhrInterceptor.hooks.push(fn);
					this.fetchInterceptor.hooks.push(fn);
			}
		}
		unhook(fn, type) {
			const removeFrom = (hooks) => {
				if (!fn) {
					hooks.length = 0;
					return;
				}
				const index = hooks.indexOf(fn);
				if (index !== -1) hooks.splice(index, 1);
			};
			switch (type) {
				case AJAX_TYPE.XHR:
					removeFrom(this.xhrInterceptor.hooks);
					break;
				case AJAX_TYPE.FETCH:
					removeFrom(this.fetchInterceptor.hooks);
					break;
				default:
					removeFrom(this.xhrInterceptor.hooks);
					removeFrom(this.fetchInterceptor.hooks);
			}
		}
	};
	function makeMap(str) {
		const map = Object.create(null);
		for (const key of str.split(",")) map[key] = 1;
		return (val) => val in map;
	}
	var EMPTY_OBJ = {};
	var EMPTY_ARR = [];
	var NOOP = () => {};
	var NO = () => false;
	var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
	var isModelListener = (key) => key.startsWith("onUpdate:");
	var extend = Object.assign;
	var remove = (arr, el) => {
		const i = arr.indexOf(el);
		if (i > -1) arr.splice(i, 1);
	};
	var hasOwnProperty$1 = Object.prototype.hasOwnProperty;
	var hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
	var isArray = Array.isArray;
	var isMap = (val) => toTypeString(val) === "[object Map]";
	var isSet = (val) => toTypeString(val) === "[object Set]";
	var isDate = (val) => toTypeString(val) === "[object Date]";
	var isFunction = (val) => typeof val === "function";
	var isString = (val) => typeof val === "string";
	var isSymbol = (val) => typeof val === "symbol";
	var isObject = (val) => val !== null && typeof val === "object";
	var isPromise = (val) => {
		return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
	};
	var objectToString = Object.prototype.toString;
	var toTypeString = (value) => objectToString.call(value);
	var toRawType = (value) => {
		return toTypeString(value).slice(8, -1);
	};
	var isPlainObject = (val) => toTypeString(val) === "[object Object]";
	var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
	var isReservedProp = makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
	var STRING_CACHE_MAX_SIZE = 1e4;
	var cacheStringFunction = (fn) => {
		let cache = Object.create(null);
		let size = 0;
		return ((str) => {
			const hit = cache[str];
			if (hit !== void 0) return hit;
			if (++size > STRING_CACHE_MAX_SIZE) {
				cache = Object.create(null);
				size = 1;
			}
			return cache[str] = fn(str);
		});
	};
	var camelizeRE = /-\w/g;
	var camelize = cacheStringFunction((str) => {
		return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
	});
	var hyphenateRE = /\B([A-Z])/g;
	var hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
	var capitalize = cacheStringFunction((str) => {
		return str.charAt(0).toUpperCase() + str.slice(1);
	});
	var toHandlerKey = cacheStringFunction((str) => {
		return str ? `on${capitalize(str)}` : ``;
	});
	var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
	var invokeArrayFns = (fns, ...arg) => {
		for (let i = 0; i < fns.length; i++) fns[i](...arg);
	};
	var def = (obj, key, value, writable = false) => {
		Object.defineProperty(obj, key, {
			configurable: true,
			enumerable: false,
			writable,
			value
		});
	};
	var looseToNumber = (val) => {
		const n = parseFloat(val);
		return isNaN(n) ? val : n;
	};
	var toNumber = (val) => {
		const n = isString(val) ? Number(val) : NaN;
		return isNaN(n) ? val : n;
	};
	var _globalThis;
	var getGlobalThis = () => {
		return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
	};
	function normalizeStyle(value) {
		if (isArray(value)) {
			const res = {};
			for (let i = 0; i < value.length; i++) {
				const item = value[i];
				const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
				if (normalized) for (const key in normalized) res[key] = normalized[key];
			}
			return res;
		} else if (isString(value) || isObject(value)) return value;
	}
	var listDelimiterRE = /;(?![^(]*\))/g;
	var propertyDelimiterRE = /:([^]+)/;
	var styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
	function parseStringStyle(cssText) {
		const ret = {};
		cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
			if (item) {
				const tmp = item.split(propertyDelimiterRE);
				tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
			}
		});
		return ret;
	}
	function normalizeClass(value) {
		let res = "";
		if (isString(value)) res = value;
		else if (isArray(value)) for (let i = 0; i < value.length; i++) {
			const normalized = normalizeClass(value[i]);
			if (normalized) res += normalized + " ";
		}
		else if (isObject(value)) {
			for (const name in value) if (value[name]) res += name + " ";
		}
		return res.trim();
	}
	var specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
	var isSpecialBooleanAttr = makeMap(specialBooleanAttrs);
	specialBooleanAttrs + "";
	function includeBooleanAttr(value) {
		return !!value || value === "";
	}
	function looseCompareArrays(a, b, seen) {
		if (a.length !== b.length) return false;
		let equal = true;
		for (let i = 0; equal && i < a.length; i++) equal = looseEqual(a[i], b[i], seen);
		return equal;
	}
	function looseCompareCollections(a, b, seen) {
		if (a.size !== b.size) return false;
		const candidates = Array.from(b);
		const matched = new Uint8Array(candidates.length);
		for (const item of a) {
			let index = -1;
			for (let i = 0; i < candidates.length; i++) if (!matched[i] && looseEqual(item, candidates[i], seen)) {
				index = i;
				break;
			}
			if (index < 0) return false;
			matched[index] = 1;
		}
		return true;
	}
	function looseCompareObjects(a, b, seen) {
		let aValidType = isMap(a);
		let bValidType = isMap(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
		aValidType = isSet(a);
		bValidType = isSet(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
		if (Object.keys(a).length !== Object.keys(b).length) return false;
		for (const key in a) {
			const aHasKey = hasOwn(a, key);
			const bHasKey = hasOwn(b, key);
			if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen)) return false;
		}
		return toComparableString(a) === toComparableString(b);
	}
	function looseCompareNested(a, b, seen, compare) {
		if (!seen) seen = [new Map(), new Map()];
		const [seenA, seenB] = seen;
		if (seenA.has(a) || seenB.has(b)) return seenA.get(a) === b && seenB.get(b) === a;
		seenA.set(a, b);
		seenB.set(b, a);
		const equal = compare(a, b, seen);
		seenA.delete(a);
		seenB.delete(b);
		return equal;
	}
	function looseEqual(a, b, seen) {
		if (a === b) return true;
		let aValidType = isDate(a);
		let bValidType = isDate(b);
		if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : false;
		aValidType = isSymbol(a);
		bValidType = isSymbol(b);
		if (aValidType || bValidType) return a === b;
		aValidType = isArray(a);
		bValidType = isArray(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareNested(a, b, seen, looseCompareArrays) : false;
		aValidType = isObject(a);
		bValidType = isObject(b);
		if (aValidType || bValidType) {
			if (!aValidType || !bValidType) return false;
			return looseCompareNested(a, b, seen, looseCompareObjects);
		}
		return String(a) === String(b);
	}
	function looseIndexOf(arr, val) {
		return arr.findIndex((item) => looseEqual(item, val));
	}
	function toComparableString(value) {
		return Object.getPrototypeOf(value) === null && value[Symbol.toPrimitive] == null && typeof value.toString !== "function" && typeof value.valueOf !== "function" ? toTypeString(value) : String(value);
	}
	var isRef$1 = (val) => {
		return !!(val && val["__v_isRef"] === true);
	};
	var toDisplayString = (val) => {
		return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
	};
	var replacer = (_key, val) => {
		if (isRef$1(val)) return replacer(_key, val.value);
		else if (isMap(val)) return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => {
			entries[stringifySymbol(key, i) + " =>"] = val2;
			return entries;
		}, {}) };
		else if (isSet(val)) return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
		else if (isSymbol(val)) return stringifySymbol(val);
		else if (isObject(val) && !isArray(val) && !isPlainObject(val)) return String(val);
		return val;
	};
	var stringifySymbol = (v, i = "") => {
		var _a;
		return isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v;
	};
	var activeEffectScope;
	var EffectScope = class {
		constructor(detached = false) {
			this.detached = detached;
			this._active = true;
			this._on = 0;
			this.effects = [];
			this.cleanups = [];
			this._isPaused = false;
			this._warnOnRun = true;
			this.__v_skip = true;
			if (!detached && activeEffectScope) {
				if (activeEffectScope.active) {
					this.parent = activeEffectScope;
					this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(this) - 1;
				} else {
					this._active = false;
					this._warnOnRun = false;
				}
			}
		}
		get active() {
			return this._active;
		}
		pause() {
			if (this._active) {
				this._isPaused = true;
				let i, l;
				if (this.scopes) {
					const scopes = this.scopes.slice();
					for (i = 0, l = scopes.length; i < l; i++) scopes[i].pause();
				}
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].pause();
			}
		}
		resume() {
			if (this._active) {
				if (this._isPaused) {
					this._isPaused = false;
					let i, l;
					if (this.scopes) {
						const scopes = this.scopes.slice();
						for (i = 0, l = scopes.length; i < l; i++) scopes[i].resume();
					}
					const effects = this.effects.slice();
					for (i = 0, l = effects.length; i < l; i++) effects[i].resume();
				}
			}
		}
		run(fn) {
			if (this._active) {
				const currentEffectScope = activeEffectScope;
				try {
					activeEffectScope = this;
					return fn();
				} finally {
					activeEffectScope = currentEffectScope;
				}
			}
		}
		on() {
			if (++this._on === 1) {
				this.prevScope = activeEffectScope;
				activeEffectScope = this;
			}
		}
		off() {
			if (this._on > 0 && --this._on === 0) {
				if (activeEffectScope === this) activeEffectScope = this.prevScope;
				else {
					let current = activeEffectScope;
					while (current) {
						if (current.prevScope === this) {
							current.prevScope = this.prevScope;
							break;
						}
						current = current.prevScope;
					}
				}
				this.prevScope = void 0;
			}
		}
		stop(fromParent) {
			if (this._active) {
				this._active = false;
				let i, l;
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].stop();
				this.effects.length = 0;
				for (i = 0, l = this.cleanups.length; i < l; i++) this.cleanups[i]();
				this.cleanups.length = 0;
				if (this.scopes) {
					const scopes = this.scopes.slice();
					for (i = 0, l = scopes.length; i < l; i++) scopes[i].stop(true);
					this.scopes.length = 0;
				}
				if (!this.detached && this.parent && !fromParent) {
					const last = this.parent.scopes.pop();
					if (last && last !== this) {
						this.parent.scopes[this.index] = last;
						last.index = this.index;
					}
				}
				this.parent = void 0;
			}
		}
	};
	function getCurrentScope() {
		return activeEffectScope;
	}
	var activeSub;
	var pausedQueueEffects = new WeakSet();
	var ReactiveEffect = class {
		constructor(fn) {
			this.fn = fn;
			this.deps = void 0;
			this.depsTail = void 0;
			this.flags = 5;
			this.next = void 0;
			this.cleanup = void 0;
			this.scheduler = void 0;
			if (activeEffectScope) {
				if (activeEffectScope.active) activeEffectScope.effects.push(this);
				else this.flags &= -2;
			}
		}
		pause() {
			this.flags |= 64;
		}
		resume() {
			if (this.flags & 64) {
				this.flags &= -65;
				if (pausedQueueEffects.has(this)) {
					pausedQueueEffects.delete(this);
					this.trigger();
				}
			}
		}
		notify() {
			if (this.flags & 2 && !(this.flags & 32)) return;
			if (!(this.flags & 8)) batch(this);
		}
		run() {
			if (!(this.flags & 1)) return this.fn();
			this.flags |= 2;
			cleanupEffect(this);
			prepareDeps(this);
			const prevEffect = activeSub;
			const prevShouldTrack = shouldTrack;
			activeSub = this;
			shouldTrack = true;
			try {
				return this.fn();
			} finally {
				cleanupDeps(this);
				activeSub = prevEffect;
				shouldTrack = prevShouldTrack;
				this.flags &= -3;
			}
		}
		stop() {
			if (this.flags & 1) {
				for (let link = this.deps; link; link = link.nextDep) removeSub(link);
				this.deps = this.depsTail = void 0;
				cleanupEffect(this);
				this.onStop && this.onStop();
				this.flags &= -2;
			}
		}
		trigger() {
			if (this.flags & 64) pausedQueueEffects.add(this);
			else if (this.scheduler) this.scheduler();
			else this.runIfDirty();
		}
		runIfDirty() {
			if (isDirty(this)) this.run();
		}
		get dirty() {
			return isDirty(this);
		}
	};
	var batchDepth = 0;
	var batchedSub;
	var batchedComputed;
	function batch(sub, isComputed = false) {
		sub.flags |= 8;
		if (isComputed) {
			sub.next = batchedComputed;
			batchedComputed = sub;
			return;
		}
		sub.next = batchedSub;
		batchedSub = sub;
	}
	function startBatch() {
		batchDepth++;
	}
	function endBatch() {
		if (--batchDepth > 0) return;
		if (batchedComputed) {
			let e = batchedComputed;
			batchedComputed = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				e = next;
			}
		}
		let error;
		while (batchedSub) {
			let e = batchedSub;
			batchedSub = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				if (e.flags & 1) try {
					e.trigger();
				} catch (err) {
					if (!error) error = err;
				}
				e = next;
			}
		}
		if (error) throw error;
	}
	function prepareDeps(sub) {
		for (let link = sub.deps; link; link = link.nextDep) {
			link.version = -1;
			link.prevActiveLink = link.dep.activeLink;
			link.dep.activeLink = link;
		}
	}
	function cleanupDeps(sub) {
		let head;
		let tail = sub.depsTail;
		let link = tail;
		while (link) {
			const prev = link.prevDep;
			if (link.version === -1) {
				if (link === tail) tail = prev;
				removeSub(link);
				removeDep(link);
			} else head = link;
			link.dep.activeLink = link.prevActiveLink;
			link.prevActiveLink = void 0;
			link = prev;
		}
		sub.deps = head;
		sub.depsTail = tail;
	}
	function isDirty(sub) {
		for (let link = sub.deps; link; link = link.nextDep) if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) return true;
		if (sub._dirty) return true;
		return false;
	}
	function refreshComputed(computed) {
		if (computed.flags & 4 && !(computed.flags & 16)) return;
		computed.flags &= -17;
		if (computed.globalVersion === globalVersion) return;
		computed.globalVersion = globalVersion;
		if (!computed.isSSR && computed.flags & 128 && (!computed.deps && !computed._dirty || !isDirty(computed))) return;
		computed.flags |= 2;
		const dep = computed.dep;
		const prevSub = activeSub;
		const prevShouldTrack = shouldTrack;
		activeSub = computed;
		shouldTrack = true;
		try {
			prepareDeps(computed);
			const value = computed.fn(computed._value);
			if (dep.version === 0 || hasChanged(value, computed._value)) {
				computed.flags |= 128;
				computed._value = value;
				dep.version++;
			}
		} catch (err) {
			dep.version++;
			throw err;
		} finally {
			activeSub = prevSub;
			shouldTrack = prevShouldTrack;
			cleanupDeps(computed);
			computed.flags &= -3;
		}
	}
	function removeSub(link, soft = false) {
		const { dep, prevSub, nextSub } = link;
		if (prevSub) {
			prevSub.nextSub = nextSub;
			link.prevSub = void 0;
		}
		if (nextSub) {
			nextSub.prevSub = prevSub;
			link.nextSub = void 0;
		}
		if (dep.subs === link) {
			dep.subs = prevSub;
			if (!prevSub && dep.computed) {
				dep.computed.flags &= -5;
				for (let l = dep.computed.deps; l; l = l.nextDep) removeSub(l, true);
			}
		}
		if (!soft && !--dep.sc && dep.map) dep.map.delete(dep.key);
	}
	function removeDep(link) {
		const { prevDep, nextDep } = link;
		if (prevDep) {
			prevDep.nextDep = nextDep;
			link.prevDep = void 0;
		}
		if (nextDep) {
			nextDep.prevDep = prevDep;
			link.nextDep = void 0;
		}
	}
	var shouldTrack = true;
	var trackStack = [];
	function pauseTracking() {
		trackStack.push(shouldTrack);
		shouldTrack = false;
	}
	function resetTracking() {
		const last = trackStack.pop();
		shouldTrack = last === void 0 ? true : last;
	}
	function cleanupEffect(e) {
		const { cleanup } = e;
		e.cleanup = void 0;
		if (cleanup) {
			const prevSub = activeSub;
			activeSub = void 0;
			try {
				cleanup();
			} finally {
				activeSub = prevSub;
			}
		}
	}
	var globalVersion = 0;
	var Link = class {
		constructor(sub, dep) {
			this.sub = sub;
			this.dep = dep;
			this.version = dep.version;
			this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
		}
	};
	var Dep = class {
		constructor(computed) {
			this.computed = computed;
			this.version = 0;
			this.activeLink = void 0;
			this.subs = void 0;
			this.map = void 0;
			this.key = void 0;
			this.sc = 0;
			this.__v_skip = true;
		}
		track(debugInfo) {
			if (!activeSub || !shouldTrack || activeSub === this.computed) return;
			let link = this.activeLink;
			if (link === void 0 || link.sub !== activeSub) {
				link = this.activeLink = new Link(activeSub, this);
				if (!activeSub.deps) activeSub.deps = activeSub.depsTail = link;
				else {
					link.prevDep = activeSub.depsTail;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
				}
				addSub(link);
			} else if (link.version === -1) {
				link.version = this.version;
				if (link.nextDep) {
					const next = link.nextDep;
					next.prevDep = link.prevDep;
					if (link.prevDep) link.prevDep.nextDep = next;
					link.prevDep = activeSub.depsTail;
					link.nextDep = void 0;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
					if (activeSub.deps === link) activeSub.deps = next;
				}
			}
			return link;
		}
		trigger(debugInfo) {
			this.version++;
			globalVersion++;
			this.notify(debugInfo);
		}
		notify(debugInfo) {
			startBatch();
			try {
				for (let link = this.subs; link; link = link.prevSub) if (link.sub.notify()) link.sub.dep.notify();
			} finally {
				endBatch();
			}
		}
	};
	function addSub(link) {
		link.dep.sc++;
		if (link.sub.flags & 4) {
			const computed = link.dep.computed;
			if (computed && !link.dep.subs) {
				computed.flags |= 20;
				for (let l = computed.deps; l; l = l.nextDep) addSub(l);
			}
			const currentTail = link.dep.subs;
			if (currentTail !== link) {
				link.prevSub = currentTail;
				if (currentTail) currentTail.nextSub = link;
			}
			link.dep.subs = link;
		}
	}
	var targetMap = new WeakMap();
	var ITERATE_KEY = Symbol("");
	var MAP_KEY_ITERATE_KEY = Symbol("");
	var ARRAY_ITERATE_KEY = Symbol("");
	function track(target, type, key) {
		if (shouldTrack && activeSub) {
			let depsMap = targetMap.get(target);
			if (!depsMap) targetMap.set(target, depsMap = new Map());
			let dep = depsMap.get(key);
			if (!dep) {
				depsMap.set(key, dep = new Dep());
				dep.map = depsMap;
				dep.key = key;
			}
			dep.track();
		}
	}
	function trigger(target, type, key, newValue, oldValue, oldTarget) {
		const depsMap = targetMap.get(target);
		if (!depsMap) {
			globalVersion++;
			return;
		}
		const run = (dep) => {
			if (dep) dep.trigger();
		};
		startBatch();
		if (type === "clear") depsMap.forEach(run);
		else {
			const targetIsArray = isArray(target);
			const isArrayIndex = targetIsArray && isIntegerKey(key);
			if (targetIsArray && key === "length") {
				const newLength = Number(newValue);
				depsMap.forEach((dep, key2) => {
					if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) run(dep);
				});
			} else {
				if (key !== void 0 || depsMap.has(void 0)) run(depsMap.get(key));
				if (isArrayIndex) run(depsMap.get(ARRAY_ITERATE_KEY));
				switch (type) {
					case "add":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						} else if (isArrayIndex) run(depsMap.get("length"));
						break;
					case "delete":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						}
						break;
					case "set": if (isMap(target)) run(depsMap.get(ITERATE_KEY));
				}
			}
		}
		endBatch();
	}
	function reactiveReadArray(array) {
		const raw = toRaw(array);
		if (raw === array) return raw;
		track(raw, "iterate", ARRAY_ITERATE_KEY);
		if (isShallow(array)) return raw;
		if (!isReadonly(array)) return raw.map(toReactive);
		return isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
	}
	function shallowReadArray(arr) {
		track(arr = toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
		return arr;
	}
	function toWrapped(target, item) {
		if (isReadonly(target)) return isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
		return toReactive(item);
	}
	var arrayInstrumentations = {
		__proto__: null,
		[Symbol.iterator]() {
			return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
		},
		concat(...args) {
			return reactiveReadArray(this).concat(...args.map((x) => isArray(x) ? reactiveReadArray(x) : x));
		},
		entries() {
			return iterator(this, "entries", (value) => {
				value[1] = toWrapped(this, value[1]);
				return value;
			});
		},
		every(fn, thisArg) {
			return apply(this, "every", fn, thisArg, void 0, arguments);
		},
		filter(fn, thisArg) {
			return apply(this, "filter", fn, thisArg, (v) => v.map((item) => toWrapped(this, item)), arguments);
		},
		find(fn, thisArg) {
			return apply(this, "find", fn, thisArg, (item) => toWrapped(this, item), arguments);
		},
		findIndex(fn, thisArg) {
			return apply(this, "findIndex", fn, thisArg, void 0, arguments);
		},
		findLast(fn, thisArg) {
			return apply(this, "findLast", fn, thisArg, (item) => toWrapped(this, item), arguments);
		},
		findLastIndex(fn, thisArg) {
			return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
		},
		forEach(fn, thisArg) {
			return apply(this, "forEach", fn, thisArg, void 0, arguments);
		},
		includes(...args) {
			return searchProxy(this, "includes", args);
		},
		indexOf(...args) {
			return searchProxy(this, "indexOf", args);
		},
		join(separator) {
			return reactiveReadArray(this).join(separator);
		},
		lastIndexOf(...args) {
			return searchProxy(this, "lastIndexOf", args);
		},
		map(fn, thisArg) {
			return apply(this, "map", fn, thisArg, void 0, arguments);
		},
		pop() {
			return noTracking(this, "pop");
		},
		push(...args) {
			return noTracking(this, "push", args);
		},
		reduce(fn, ...args) {
			return reduce(this, "reduce", fn, args);
		},
		reduceRight(fn, ...args) {
			return reduce(this, "reduceRight", fn, args);
		},
		shift() {
			return noTracking(this, "shift");
		},
		some(fn, thisArg) {
			return apply(this, "some", fn, thisArg, void 0, arguments);
		},
		splice(...args) {
			return noTracking(this, "splice", args);
		},
		toReversed() {
			return reactiveReadArray(this).toReversed();
		},
		toSorted(comparer) {
			return reactiveReadArray(this).toSorted(comparer);
		},
		toSpliced(...args) {
			return reactiveReadArray(this).toSpliced(...args);
		},
		unshift(...args) {
			return noTracking(this, "unshift", args);
		},
		values() {
			return iterator(this, "values", (item) => toWrapped(this, item));
		}
	};
	function iterator(self, method, wrapValue) {
		const arr = shallowReadArray(self);
		const methodFn = arr[method];
		const iter = methodFn.call(arr);
		if (arr !== self && !isShallow(self)) {
			if (iter[Symbol.toStringTag] === "Array Iterator") {
				const wrapped = Object.create(Object.getPrototypeOf(iter));
				wrapped.next = () => wrapResult(iter.next(), wrapValue);
				if (methodFn !== arrayProto[method]) Object.defineProperties(wrapped, {
					return: { get() {
						const fn = iter.return;
						return typeof fn === "function" ? fn.bind(iter) : fn;
					} },
					throw: { get() {
						const fn = iter.throw;
						return typeof fn === "function" ? fn.bind(iter) : fn;
					} }
				});
				return wrapped;
			}
			iter._next = iter.next;
			iter.next = () => wrapResult(iter._next(), wrapValue);
		}
		return iter;
	}
	function wrapResult(result, wrapValue) {
		if (!result.done) result.value = wrapValue(result.value);
		return result;
	}
	var arrayProto = Array.prototype;
	function apply(self, method, fn, thisArg, wrappedRetFn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !isShallow(self);
		const methodFn = arr[method];
		if (methodFn !== arrayProto[method]) {
			const result2 = methodFn.apply(self, args);
			return needsWrap ? toReactive(result2) : result2;
		}
		let wrappedFn = fn;
		if (arr !== self) {
			if (needsWrap) wrappedFn = function(item, index) {
				return fn.call(this, toWrapped(self, item), index, self);
			};
			else if (fn.length > 2) wrappedFn = function(item, index) {
				return fn.call(this, item, index, self);
			};
		}
		const result = methodFn.call(arr, wrappedFn, thisArg);
		return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
	}
	function reduce(self, method, fn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !isShallow(self);
		let wrappedFn = fn;
		let wrapInitialAccumulator = false;
		if (arr !== self) {
			if (needsWrap) {
				wrapInitialAccumulator = args.length === 0;
				wrappedFn = function(acc, item, index) {
					if (wrapInitialAccumulator) {
						wrapInitialAccumulator = false;
						acc = toWrapped(self, acc);
					}
					return fn.call(this, acc, toWrapped(self, item), index, self);
				};
			} else if (fn.length > 3) wrappedFn = function(acc, item, index) {
				return fn.call(this, acc, item, index, self);
			};
		}
		const result = arr[method](wrappedFn, ...args);
		return wrapInitialAccumulator ? toWrapped(self, result) : result;
	}
	function searchProxy(self, method, args) {
		const arr = toRaw(self);
		track(arr, "iterate", ARRAY_ITERATE_KEY);
		const res = arr[method](...args);
		if ((res === -1 || res === false) && isProxy(args[0])) {
			args[0] = toRaw(args[0]);
			return arr[method](...args);
		}
		return res;
	}
	function noTracking(self, method, args = []) {
		pauseTracking();
		startBatch();
		const res = toRaw(self)[method].apply(self, args);
		endBatch();
		resetTracking();
		return res;
	}
	var isNonTrackableKeys = makeMap(`__proto__,__v_isRef,__isVue`);
	var builtInSymbols = new Set(Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
	function hasOwnProperty(key) {
		if (!isSymbol(key)) key = String(key);
		const obj = toRaw(this);
		track(obj, "has", key);
		return obj.hasOwnProperty(key);
	}
	var BaseReactiveHandler = class {
		constructor(_isReadonly = false, _isShallow = false) {
			this._isReadonly = _isReadonly;
			this._isShallow = _isShallow;
		}
		get(target, key, receiver) {
			if (key === "__v_skip") return target["__v_skip"];
			const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_isShallow") return isShallow2;
			else if (key === "__v_raw") {
				if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) return target;
				return;
			}
			const targetIsArray = isArray(target);
			if (!isReadonly2) {
				let fn;
				if (targetIsArray && (fn = arrayInstrumentations[key])) return fn;
				if (key === "hasOwnProperty") return hasOwnProperty;
			}
			const res = Reflect.get(target, key, isRef(target) ? target : receiver);
			if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) return res;
			if (!isReadonly2) track(target, "get", key);
			if (isShallow2) return res;
			if (isRef(res)) {
				const value = targetIsArray && isIntegerKey(key) ? res : res.value;
				return isReadonly2 && isObject(value) ? readonly(value) : value;
			}
			if (isObject(res)) return isReadonly2 ? readonly(res) : reactive(res);
			return res;
		}
	};
	var MutableReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(false, isShallow2);
		}
		set(target, key, value, receiver) {
			let oldValue = target[key];
			const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
			if (!this._isShallow) {
				const isOldValueReadonly = isReadonly(oldValue);
				if (!isShallow(value) && !isReadonly(value)) {
					oldValue = toRaw(oldValue);
					value = toRaw(value);
				}
				if (!isArrayWithIntegerKey && isRef(oldValue) && !isRef(value)) {
					if (isOldValueReadonly) return true;
					else {
						oldValue.value = value;
						return true;
					}
				}
			}
			const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
			const result = Reflect.set(target, key, value, isRef(target) ? target : receiver);
			if (target === toRaw(receiver) && result) {
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
			}
			return result;
		}
		deleteProperty(target, key) {
			const hadKey = hasOwn(target, key);
			const oldValue = target[key];
			const result = Reflect.deleteProperty(target, key);
			if (result && hadKey) trigger(target, "delete", key, void 0, oldValue);
			return result;
		}
		has(target, key) {
			const result = Reflect.has(target, key);
			if (!isSymbol(key) || !builtInSymbols.has(key)) track(target, "has", key);
			return result;
		}
		ownKeys(target) {
			track(target, "iterate", isArray(target) ? "length" : ITERATE_KEY);
			return Reflect.ownKeys(target);
		}
	};
	var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(true, isShallow2);
		}
		set(target, key) {
			return true;
		}
		deleteProperty(target, key) {
			return true;
		}
	};
	var mutableHandlers = new MutableReactiveHandler();
	var readonlyHandlers = new ReadonlyReactiveHandler();
	var shallowReactiveHandlers = new MutableReactiveHandler(true);
	var toShallow = (value) => value;
	var getProto = (v) => Reflect.getPrototypeOf(v);
	function createIterableMethod(method, isReadonly2, isShallow2) {
		return function(...args) {
			const target = this["__v_raw"];
			const rawTarget = toRaw(target);
			const targetIsMap = isMap(rawTarget);
			const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
			const isKeyOnly = method === "keys" && targetIsMap;
			const innerIterator = target[method](...args);
			const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
			!isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
			return extend(Object.create(innerIterator), { next() {
				const { value, done } = innerIterator.next();
				return done ? {
					value,
					done
				} : {
					value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
					done
				};
			} });
		};
	}
	function createReadonlyMethod(type) {
		return function(...args) {
			return type === "delete" ? false : type === "clear" ? void 0 : this;
		};
	}
	function createInstrumentations(readonly, shallow) {
		const instrumentations = {
			get(key) {
				const target = this["__v_raw"];
				const rawTarget = toRaw(target);
				const rawKey = toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "get", key);
					track(rawTarget, "get", rawKey);
				}
				const { has } = getProto(rawTarget);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				if (has.call(rawTarget, key)) return wrap(target.get(key));
				else if (has.call(rawTarget, rawKey)) return wrap(target.get(rawKey));
				else if (target !== rawTarget) target.get(key);
			},
			get size() {
				const target = this["__v_raw"];
				!readonly && track(toRaw(target), "iterate", ITERATE_KEY);
				return target.size;
			},
			has(key) {
				const target = this["__v_raw"];
				const rawTarget = toRaw(target);
				const rawKey = toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "has", key);
					track(rawTarget, "has", rawKey);
				}
				return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
			},
			forEach(callback, thisArg) {
				const observed = this;
				const target = observed["__v_raw"];
				const rawTarget = toRaw(target);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				!readonly && track(rawTarget, "iterate", ITERATE_KEY);
				return target.forEach((value, key) => {
					return callback.call(thisArg, wrap(value), wrap(key), observed);
				});
			}
		};
		extend(instrumentations, readonly ? {
			add: createReadonlyMethod("add"),
			set: createReadonlyMethod("set"),
			delete: createReadonlyMethod("delete"),
			clear: createReadonlyMethod("clear")
		} : {
			add(value) {
				const target = toRaw(this);
				const proto = getProto(target);
				const rawValue = toRaw(value);
				const valueToAdd = !shallow && !isShallow(value) && !isReadonly(value) ? rawValue : value;
				if (!(proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue))) {
					target.add(valueToAdd);
					trigger(target, "add", valueToAdd, valueToAdd);
				}
				return this;
			},
			set(key, value) {
				if (!shallow && !isShallow(value) && !isReadonly(value)) value = toRaw(value);
				const target = toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get.call(target, key);
				target.set(key, value);
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
				return this;
			},
			delete(key) {
				const target = toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get ? get.call(target, key) : void 0;
				const result = target.delete(key);
				if (hadKey) trigger(target, "delete", key, void 0, oldValue);
				return result;
			},
			clear() {
				const target = toRaw(this);
				const hadItems = target.size !== 0;
				const oldTarget = void 0;
				const result = target.clear();
				if (hadItems) trigger(target, "clear", void 0, void 0, oldTarget);
				return result;
			}
		});
		[
			"keys",
			"values",
			"entries",
			Symbol.iterator
		].forEach((method) => {
			instrumentations[method] = createIterableMethod(method, readonly, shallow);
		});
		return instrumentations;
	}
	function createInstrumentationGetter(isReadonly2, shallow) {
		const instrumentations = createInstrumentations(isReadonly2, shallow);
		return (target, key, receiver) => {
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_isShallow") return shallow;
			else if (key === "__v_raw") return target;
			return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
		};
	}
	var mutableCollectionHandlers = { get: createInstrumentationGetter(false, false) };
	var shallowCollectionHandlers = { get: createInstrumentationGetter(false, true) };
	var readonlyCollectionHandlers = { get: createInstrumentationGetter(true, false) };
	var reactiveMap = new WeakMap();
	var shallowReactiveMap = new WeakMap();
	var readonlyMap = new WeakMap();
	var shallowReadonlyMap = new WeakMap();
	function targetTypeMap(rawType) {
		switch (rawType) {
			case "Object":
			case "Array": return 1;
			case "Map":
			case "Set":
			case "WeakMap":
			case "WeakSet": return 2;
			default: return 0;
		}
	}
	function reactive(target) {
		if (isReadonly(target)) return target;
		return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
	}
	function shallowReactive(target) {
		return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
	}
	function readonly(target) {
		return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
	}
	function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
		if (!isObject(target)) return target;
		if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) return target;
		if (target["__v_skip"] || !Object.isExtensible(target)) return target;
		const existingProxy = proxyMap.get(target);
		if (existingProxy) return existingProxy;
		const targetType = targetTypeMap(toRawType(target));
		if (targetType === 0) return target;
		const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
		proxyMap.set(target, proxy);
		return proxy;
	}
	function isReactive(value) {
		if (isReadonly(value)) return isReactive(value["__v_raw"]);
		return !!(value && value["__v_isReactive"]);
	}
	function isReadonly(value) {
		return !!(value && value["__v_isReadonly"]);
	}
	function isShallow(value) {
		return !!(value && value["__v_isShallow"]);
	}
	function isProxy(value) {
		return value ? !!value["__v_raw"] : false;
	}
	function toRaw(observed) {
		const raw = observed && observed["__v_raw"];
		return raw ? toRaw(raw) : observed;
	}
	function markRaw(value) {
		if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) def(value, "__v_skip", true);
		return value;
	}
	var toReactive = (value) => isObject(value) ? reactive(value) : value;
	var toReadonly = (value) => isObject(value) ? readonly(value) : value;
	function isRef(r) {
		return r ? r["__v_isRef"] === true : false;
	}
	function ref(value) {
		return createRef(value, false);
	}
	function shallowRef(value) {
		return createRef(value, true);
	}
	function createRef(rawValue, shallow) {
		if (isRef(rawValue)) return rawValue;
		return new RefImpl(rawValue, shallow);
	}
	var RefImpl = class {
		constructor(value, isShallow2) {
			this.dep = new Dep();
			this["__v_isRef"] = true;
			this["__v_isShallow"] = false;
			this._rawValue = isShallow2 ? value : toRaw(value);
			this._value = isShallow2 ? value : toReactive(value);
			this["__v_isShallow"] = isShallow2;
		}
		get value() {
			this.dep.track();
			return this._value;
		}
		set value(newValue) {
			const oldValue = this._rawValue;
			const useDirectValue = this["__v_isShallow"] || isShallow(newValue) || isReadonly(newValue);
			newValue = useDirectValue ? newValue : toRaw(newValue);
			if (hasChanged(newValue, oldValue)) {
				this._rawValue = newValue;
				this._value = useDirectValue ? newValue : toReactive(newValue);
				this.dep.trigger();
			}
		}
	};
	function unref(ref2) {
		return isRef(ref2) ? ref2.value : ref2;
	}
	var shallowUnwrapHandlers = {
		get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
		set: (target, key, value, receiver) => {
			const oldValue = target[key];
			if (isRef(oldValue) && !isRef(value)) {
				oldValue.value = value;
				return true;
			} else return Reflect.set(target, key, value, receiver);
		}
	};
	function proxyRefs(objectWithRefs) {
		return isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
	}
	var ComputedRefImpl = class {
		constructor(fn, setter, isSSR) {
			this.fn = fn;
			this.setter = setter;
			this._value = void 0;
			this.dep = new Dep(this);
			this.__v_isRef = true;
			this.deps = void 0;
			this.depsTail = void 0;
			this.flags = 16;
			this.globalVersion = globalVersion - 1;
			this.next = void 0;
			this.effect = this;
			this["__v_isReadonly"] = !setter;
			this.isSSR = isSSR;
		}
		notify() {
			this.flags |= 16;
			if (!(this.flags & 8) && activeSub !== this) {
				batch(this, true);
				return true;
			}
		}
		get value() {
			const link = this.dep.track();
			refreshComputed(this);
			if (link) link.version = this.dep.version;
			return this._value;
		}
		set value(newValue) {
			if (this.setter) this.setter(newValue);
		}
	};
	function computed$1(getterOrOptions, debugOptions, isSSR = false) {
		let getter;
		let setter;
		if (isFunction(getterOrOptions)) getter = getterOrOptions;
		else {
			getter = getterOrOptions.get;
			setter = getterOrOptions.set;
		}
		return new ComputedRefImpl(getter, setter, isSSR);
	}
	var INITIAL_WATCHER_VALUE = {};
	var cleanupMap = new WeakMap();
	var activeWatcher = void 0;
	function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
		if (owner) {
			let cleanups = cleanupMap.get(owner);
			if (!cleanups) cleanupMap.set(owner, cleanups = []);
			cleanups.push(cleanupFn);
		}
	}
	function watch$1(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, once, scheduler, augmentJob, call } = options;
		const reactiveGetter = (source2) => {
			if (deep) return source2;
			if (isShallow(source2) || deep === false || deep === 0) return traverse(source2, 1);
			return traverse(source2);
		};
		let effect;
		let getter;
		let cleanup;
		let boundCleanup;
		let forceTrigger = false;
		let isMultiSource = false;
		if (isRef(source)) {
			getter = () => source.value;
			forceTrigger = isShallow(source);
		} else if (isReactive(source)) {
			getter = () => reactiveGetter(source);
			forceTrigger = true;
		} else if (isArray(source)) {
			isMultiSource = true;
			forceTrigger = source.some((s) => isReactive(s) || isShallow(s));
			getter = () => source.map((s) => {
				if (isRef(s)) return s.value;
				else if (isReactive(s)) return reactiveGetter(s);
				else if (isFunction(s)) return call ? call(s, 2) : s();
			});
		} else if (isFunction(source)) {
			if (cb) getter = call ? () => call(source, 2) : source;
			else getter = () => {
				if (cleanup) {
					pauseTracking();
					try {
						cleanup();
					} finally {
						resetTracking();
					}
				}
				const currentEffect = activeWatcher;
				activeWatcher = effect;
				try {
					return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
				} finally {
					activeWatcher = currentEffect;
				}
			};
		} else getter = NOOP;
		if (cb && deep) {
			const baseGetter = getter;
			const depth = deep === true ? 1e400 : deep;
			getter = () => traverse(baseGetter(), depth);
		}
		const scope = getCurrentScope();
		const watchHandle = () => {
			effect.stop();
			if (scope && scope.active) remove(scope.effects, effect);
		};
		if (once && cb) {
			const _cb = cb;
			cb = (...args) => {
				try {
					return _cb(...args);
				} finally {
					watchHandle();
				}
			};
		}
		let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
		const job = (immediateFirstRun) => {
			if (!(effect.flags & 1) || !effect.dirty && !immediateFirstRun) return;
			if (cb) {
				const newValue = effect.run();
				if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
					const currentWatcher = activeWatcher;
					pauseTracking();
					try {
						if (cleanup) cleanup();
						activeWatcher = effect;
						const args = [
							newValue,
							oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
							boundCleanup
						];
						oldValue = newValue;
						call ? call(cb, 3, args) : cb(...args);
					} finally {
						activeWatcher = currentWatcher;
						resetTracking();
					}
				}
			} else effect.run();
		};
		if (augmentJob) augmentJob(job);
		effect = new ReactiveEffect(getter);
		effect.scheduler = scheduler ? () => scheduler(job, false) : job;
		boundCleanup = (fn) => onWatcherCleanup(fn, false, effect);
		cleanup = effect.onStop = () => {
			const cleanups = cleanupMap.get(effect);
			if (cleanups) {
				if (call) call(cleanups, 4);
				else for (const cleanup2 of cleanups) cleanup2();
				cleanupMap.delete(effect);
			}
		};
		if (cb) {
			if (immediate) job(true);
			else oldValue = effect.run();
		} else if (scheduler) scheduler(job.bind(null, true), true);
		else effect.run();
		watchHandle.pause = effect.pause.bind(effect);
		watchHandle.resume = effect.resume.bind(effect);
		watchHandle.stop = watchHandle;
		return watchHandle;
	}
	function traverse(value, depth = 1e400, seen) {
		if (depth <= 0 || !isObject(value) || value["__v_skip"]) return value;
		seen = seen || new Map();
		if ((seen.get(value) || 0) >= depth) return value;
		seen.set(value, depth);
		depth--;
		if (isRef(value)) traverse(value.value, depth, seen);
		else if (isArray(value)) for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
		else if (isSet(value) || isMap(value)) value.forEach((v) => {
			traverse(v, depth, seen);
		});
		else if (isPlainObject(value)) {
			for (const key in value) traverse(value[key], depth, seen);
			for (const key of Object.getOwnPropertySymbols(value)) if (Object.prototype.propertyIsEnumerable.call(value, key)) traverse(value[key], depth, seen);
		}
		return value;
	}
	function callWithErrorHandling(fn, instance, type, args) {
		try {
			return args ? fn(...args) : fn();
		} catch (err) {
			handleError(err, instance, type);
		}
	}
	function callWithAsyncErrorHandling(fn, instance, type, args) {
		if (isFunction(fn)) {
			const res = callWithErrorHandling(fn, instance, type, args);
			if (res && isPromise(res)) res.catch((err) => {
				handleError(err, instance, type, void 0, true);
			});
			return res;
		}
		if (isArray(fn)) {
			const values = [];
			for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
			return values;
		}
	}
	function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
		const contextVNode = instance ? instance.vnode : null;
		const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
		if (instance) {
			let cur = instance.parent;
			const exposedInstance = instance.proxy;
			const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
			while (cur) {
				const errorCapturedHooks = cur.ec;
				if (errorCapturedHooks && !cur.isUnmounted && (!isAsyncError || cur.scope.active)) {
					for (let i = 0; i < errorCapturedHooks.length; i++) if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) return;
				}
				cur = cur.parent;
			}
			if (errorHandler) {
				pauseTracking();
				callWithErrorHandling(errorHandler, null, 10, [
					err,
					exposedInstance,
					errorInfo
				]);
				resetTracking();
				return;
			}
		}
		logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
	}
	function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
		if (throwInProd) throw err;
		else console.error(err);
	}
	var queue = [];
	var flushIndex = -1;
	var pendingPostFlushCbs = [];
	var activePostFlushCbs = null;
	var postFlushIndex = 0;
	var resolvedPromise = Promise.resolve();
	var currentFlushPromise = null;
	function nextTick(fn) {
		const p = currentFlushPromise || resolvedPromise;
		return fn ? p.then(this ? fn.bind(this) : fn) : p;
	}
	function findInsertionIndex(id) {
		let start = flushIndex + 1;
		let end = queue.length;
		while (start < end) {
			const middle = start + end >>> 1;
			const middleJob = queue[middle];
			const middleJobId = getId(middleJob);
			if (middleJobId < id || middleJobId === id && middleJob.flags & 2) start = middle + 1;
			else end = middle;
		}
		return start;
	}
	function queueJob(job) {
		if (!(job.flags & 1)) {
			const jobId = getId(job);
			const lastJob = queue[queue.length - 1];
			if (!lastJob || !(job.flags & 2) && jobId >= getId(lastJob)) queue.push(job);
			else queue.splice(findInsertionIndex(jobId), 0, job);
			job.flags |= 1;
			queueFlush();
		}
	}
	function queueFlush() {
		if (!currentFlushPromise) currentFlushPromise = resolvedPromise.then(flushJobs);
	}
	function queuePostFlushCb(cb) {
		if (!isArray(cb)) {
			if (activePostFlushCbs && cb.id === -1) activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
			else if (!(cb.flags & 1)) {
				pendingPostFlushCbs.push(cb);
				cb.flags |= 1;
			}
		} else for (let i = 0; i < cb.length; i++) pendingPostFlushCbs.push(cb[i]);
		queueFlush();
	}
	function flushPreFlushCbs(instance, minUid, seen, i = flushIndex + 1) {
		for (; i < queue.length; i++) {
			const cb = queue[i];
			if (cb && cb.flags & 2) {
				if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) continue;
				queue.splice(i, 1);
				i = instance ? i - 1 : flushIndex;
				if (cb.flags & 4) cb.flags &= -2;
				cb();
				if (!(cb.flags & 4)) cb.flags &= -2;
			}
		}
	}
	function flushPostFlushCbs(seen, skip, minUid = 0) {
		if (pendingPostFlushCbs.length) {
			let cbs = pendingPostFlushCbs;
			let kept = 0;
			if (skip) {
				cbs = [];
				for (let i = 0; i < pendingPostFlushCbs.length; i++) {
					const cb = pendingPostFlushCbs[i];
					if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) pendingPostFlushCbs[kept++] = cb;
					else cbs.push(cb);
				}
			}
			const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
			pendingPostFlushCbs.length = kept;
			if (activePostFlushCbs) {
				for (let i = 0; i < deduped.length; i++) activePostFlushCbs.push(deduped[i]);
				return;
			}
			activePostFlushCbs = deduped;
			for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
				const cb = activePostFlushCbs[postFlushIndex];
				if (cb.flags & 4) cb.flags &= -2;
				if (!(cb.flags & 8)) cb();
				cb.flags &= -2;
			}
			activePostFlushCbs = null;
			postFlushIndex = 0;
		}
	}
	var isFlushing = false;
	function flushOnAppMount(fn, minUid) {
		if (isFlushing) {
			fn();
			return;
		}
		const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
		fn();
		isFlushing = true;
		try {
			flushPreFlushCbs(void 0, minUid);
			flushPostFlushCbs(void 0, queued, minUid);
		} finally {
			isFlushing = false;
		}
	}
	var getId = (job) => job.id == null ? job.flags & 2 ? -1 : 1e400 : job.id;
	function flushJobs(seen) {
		try {
			for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
				const job = queue[flushIndex];
				if (job && !(job.flags & 8)) {
					if (job.flags & 4) job.flags &= -2;
					callWithErrorHandling(job, job.i, job.i ? 15 : 14);
					if (!(job.flags & 4)) job.flags &= -2;
				}
			}
		} finally {
			for (; flushIndex < queue.length; flushIndex++) {
				const job = queue[flushIndex];
				if (job) job.flags &= -2;
			}
			flushIndex = -1;
			queue.length = 0;
			flushPostFlushCbs(seen);
			currentFlushPromise = null;
			if (queue.length || pendingPostFlushCbs.length) flushJobs(seen);
		}
	}
	var currentRenderingInstance = null;
	var currentScopeId = null;
	function setCurrentRenderingInstance(instance) {
		const prev = currentRenderingInstance;
		currentRenderingInstance = instance;
		currentScopeId = instance && instance.type.__scopeId || null;
		return prev;
	}
	function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
		if (!ctx) return fn;
		if (fn._n) return fn;
		const renderFnWithContext = (...args) => {
			if (renderFnWithContext._d) setBlockTracking(-1);
			const prevInstance = setCurrentRenderingInstance(ctx);
			const prevStackSize = blockStack.length;
			let res;
			try {
				res = fn(...args);
			} finally {
				for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
				setCurrentRenderingInstance(prevInstance);
				if (renderFnWithContext._d) setBlockTracking(1);
			}
			return res;
		};
		renderFnWithContext._n = true;
		renderFnWithContext._c = true;
		renderFnWithContext._d = true;
		return renderFnWithContext;
	}
	function withDirectives(vnode, directives) {
		if (currentRenderingInstance === null) return vnode;
		const instance = getComponentPublicInstance(currentRenderingInstance);
		const bindings = vnode.dirs || (vnode.dirs = []);
		for (let i = 0; i < directives.length; i++) {
			let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
			if (dir) {
				if (isFunction(dir)) dir = {
					mounted: dir,
					updated: dir
				};
				if (dir.deep) traverse(value);
				bindings.push({
					dir,
					instance,
					value,
					oldValue: void 0,
					arg,
					modifiers
				});
			}
		}
		return vnode;
	}
	function invokeDirectiveHook(vnode, prevVNode, instance, name) {
		let hookVNode = vnode;
		if (name === "beforeMount") vnode._mount = vnode;
		else if (name === "beforeUpdate") {
			const mount = prevVNode && prevVNode._mount;
			if (mount) {
				mount._latest = vnode;
				vnode._mount = mount;
			}
		} else if (name === "mounted") {
			const latest = vnode._latest;
			vnode._mount = vnode._latest = void 0;
			if (latest) {
				hookVNode = latest;
				latest._mount = void 0;
			}
		}
		const bindings = hookVNode.dirs;
		const oldBindings = prevVNode && prevVNode.dirs;
		for (let i = 0; i < bindings.length; i++) {
			let binding = bindings[i];
			if (oldBindings) binding.oldValue = oldBindings[i].value;
			else if (name === "mounted" && binding.oldValue !== void 0) binding = extend({}, binding, { oldValue: void 0 });
			let hook = binding.dir[name];
			if (hook) {
				pauseTracking();
				callWithAsyncErrorHandling(hook, instance, 8, [
					vnode.el,
					binding,
					hookVNode,
					prevVNode
				]);
				resetTracking();
			}
		}
	}
	function provide(key, value) {
		if (currentInstance) {
			let provides = currentInstance.provides;
			const parentProvides = currentInstance.parent && currentInstance.parent.provides;
			if (parentProvides === provides) provides = currentInstance.provides = Object.create(parentProvides);
			provides[key] = value;
		}
	}
	function inject(key, defaultValue, treatDefaultAsFactory = false) {
		const instance = getCurrentInstance();
		if (instance || currentApp) {
			let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
			if (provides && key in provides) return provides[key];
			else if (arguments.length > 1) return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
		}
	}
	var ssrContextKey = Symbol.for("v-scx");
	var useSSRContext = () => {
		{
			const ctx = inject(ssrContextKey);
			if (!ctx) {}
			return ctx;
		}
	};
	function watch(source, cb, options) {
		return doWatch(source, cb, options);
	}
	function doWatch(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, flush, once } = options;
		const baseWatchOptions = extend({}, options);
		const runsImmediately = cb && immediate || !cb && flush !== "post";
		let ssrCleanup;
		if (isInSSRComponentSetup) {
			if (flush === "sync") {
				const ctx = useSSRContext();
				ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
			} else if (!runsImmediately) {
				const watchStopHandle = () => {};
				watchStopHandle.stop = NOOP;
				watchStopHandle.resume = NOOP;
				watchStopHandle.pause = NOOP;
				return watchStopHandle;
			}
		}
		const instance = currentInstance;
		baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
		let isPre = false;
		if (flush === "post") baseWatchOptions.scheduler = (job) => {
			job.i = instance;
			queuePostRenderEffect(job, instance && instance.suspense);
		};
		else if (flush !== "sync") {
			isPre = true;
			baseWatchOptions.scheduler = (job, isFirstRun) => {
				if (isFirstRun) job();
				else queueJob(job);
			};
		}
		baseWatchOptions.augmentJob = (job) => {
			if (cb) job.flags |= 4;
			if (isPre) {
				job.flags |= 2;
				if (instance) {
					job.id = instance.uid;
					job.i = instance;
				}
			}
		};
		const watchHandle = watch$1(source, cb, baseWatchOptions);
		if (isInSSRComponentSetup) {
			if (ssrCleanup) ssrCleanup.push(watchHandle);
			else if (runsImmediately) watchHandle();
		}
		return watchHandle;
	}
	function instanceWatch(source, value, options) {
		const publicThis = this.proxy;
		const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
		let cb;
		if (isFunction(value)) cb = value;
		else {
			cb = value.handler;
			options = value;
		}
		const reset = setCurrentInstance(this);
		const res = doWatch(getter, cb.bind(publicThis), options);
		reset();
		return res;
	}
	function createPathGetter(ctx, path) {
		const segments = path.split(".");
		return () => {
			let cur = ctx;
			for (let i = 0; i < segments.length && cur; i++) cur = cur[segments[i]];
			return cur;
		};
	}
	var TeleportEndKey = Symbol("_vte");
	var isTeleport = (type) => type.__isTeleport;
	var leaveCbKey = Symbol("_leaveCb");
	var enterCbKey = Symbol("_enterCb");
	function useTransitionState() {
		const state = {
			isMounted: false,
			isLeaving: false,
			isUnmounting: false,
			leavingVNodes: new Map()
		};
		onMounted(() => {
			state.isMounted = true;
		});
		onBeforeUnmount(() => {
			state.isUnmounting = true;
		});
		return state;
	}
	var TransitionHookValidator = [Function, Array];
	var BaseTransitionPropsValidators = {
		mode: String,
		appear: Boolean,
		persisted: Boolean,
		onBeforeEnter: TransitionHookValidator,
		onEnter: TransitionHookValidator,
		onAfterEnter: TransitionHookValidator,
		onEnterCancelled: TransitionHookValidator,
		onBeforeLeave: TransitionHookValidator,
		onLeave: TransitionHookValidator,
		onAfterLeave: TransitionHookValidator,
		onLeaveCancelled: TransitionHookValidator,
		onBeforeAppear: TransitionHookValidator,
		onAppear: TransitionHookValidator,
		onAfterAppear: TransitionHookValidator,
		onAppearCancelled: TransitionHookValidator
	};
	var BaseTransitionImpl = {
		name: `BaseTransition`,
		props: BaseTransitionPropsValidators,
		setup(props, { slots }) {
			const instance = getCurrentInstance();
			const state = useTransitionState();
			return () => {
				const children = slots.default && getTransitionRawChildren(slots.default(), true);
				const child = children && children.length ? findNonCommentChild(children) : instance.subTree ? createCommentVNode() : void 0;
				if (!child) return;
				const rawProps = toRaw(props);
				const { mode } = rawProps;
				if (state.isLeaving) return emptyPlaceholder(child);
				const innerChild = getInnerChild$1(child);
				if (!innerChild) return emptyPlaceholder(child);
				const enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance);
				if (innerChild.type !== Comment) setTransitionHooks(innerChild, enterHooks);
				let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
				if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && getTransitionRoot(instance.subTree)) {
					let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
					setTransitionHooks(oldInnerChild, leavingHooks);
					if (mode === "out-in" && innerChild.type !== Comment) {
						state.isLeaving = true;
						leavingHooks.afterLeave = () => {
							state.isLeaving = false;
							if (!(instance.job.flags & 8)) {
								if (instance.effect.flags & 2) {
									const job = () => {
										if (!(instance.job.flags & 8)) instance.update();
									};
									job.i = instance;
									queueJob(job);
								} else instance.update();
							}
							delete leavingHooks.afterLeave;
							oldInnerChild = void 0;
						};
						return emptyPlaceholder(child);
					} else if (mode === "in-out" && innerChild.type !== Comment) leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
						const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
						leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
						el[leaveCbKey] = () => {
							earlyRemove();
							el[leaveCbKey] = void 0;
							delete enterHooks.delayedLeave;
							oldInnerChild = void 0;
						};
						enterHooks.delayedLeave = () => {
							delayedLeave();
							delete enterHooks.delayedLeave;
							oldInnerChild = void 0;
						};
					};
					else oldInnerChild = void 0;
				} else if (oldInnerChild) oldInnerChild = void 0;
				return child;
			};
		}
	};
	function findNonCommentChild(children) {
		let child = children[0];
		if (children.length > 1) {
			for (const c of children) if (c.type !== Comment) {
				child = c;
				break;
			}
		}
		return child;
	}
	var BaseTransition = BaseTransitionImpl;
	function getLeavingNodesForType(state, vnode) {
		const { leavingVNodes } = state;
		let leavingVNodesCache = leavingVNodes.get(vnode.type);
		if (!leavingVNodesCache) {
			leavingVNodesCache = Object.create(null);
			leavingVNodes.set(vnode.type, leavingVNodesCache);
		}
		return leavingVNodesCache;
	}
	function resolveTransitionHooks(vnode, props, state, instance) {
		const { appear, mode, persisted = false, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props;
		const key = String(vnode.key);
		const leavingVNodesCache = getLeavingNodesForType(state, vnode);
		const callHook = (hook, args) => {
			hook && callWithAsyncErrorHandling(hook, instance, 9, args);
		};
		const callAsyncHook = (hook, args) => {
			const done = args[1];
			callHook(hook, args);
			if (isArray(hook)) {
				if (hook.every((hook2) => hook2.length <= 1)) done();
			} else if (hook.length <= 1) done();
		};
		const hooks = {
			mode,
			persisted,
			beforeEnter(el) {
				let hook = onBeforeEnter;
				if (!state.isMounted) {
					if (appear) hook = onBeforeAppear || onBeforeEnter;
					else return;
				}
				if (el[leaveCbKey]) el[leaveCbKey](true);
				const leavingVNode = leavingVNodesCache[key];
				if (leavingVNode && isSameVNodeType(vnode, leavingVNode)) {
					let leavingCb = leavingVNode.el[leaveCbKey];
					if (!leavingCb) {
						const leavingRoot = getTransitionRoot(leavingVNode);
						leavingCb = leavingRoot && leavingRoot.el[leaveCbKey];
					}
					if (leavingCb) leavingCb();
				}
				callHook(hook, [el]);
			},
			enter(el) {
				if (el[leaveCbKey]) {
					if (hooks.delayedLeave) hooks.delayedLeave();
					return;
				}
				let hook = onEnter;
				let afterHook = onAfterEnter;
				let cancelHook = onEnterCancelled;
				if (!state.isMounted) {
					if (appear) {
						hook = onAppear || onEnter;
						afterHook = onAfterAppear || onAfterEnter;
						cancelHook = onAppearCancelled || onEnterCancelled;
					} else return;
				}
				let called = false;
				el[enterCbKey] = (cancelled) => {
					if (called) return;
					called = true;
					if (cancelled) callHook(cancelHook, [el]);
					else callHook(afterHook, [el]);
					if (hooks.delayedLeave) hooks.delayedLeave();
					el[enterCbKey] = void 0;
				};
				const done = el[enterCbKey].bind(null, false);
				if (hook) callAsyncHook(hook, [el, done]);
				else done();
			},
			leave(el, remove) {
				const key2 = String(vnode.key);
				if (el[enterCbKey]) el[enterCbKey](true);
				if (state.isUnmounting) return remove();
				callHook(onBeforeLeave, [el]);
				let called = false;
				el[leaveCbKey] = (cancelled) => {
					if (called) return;
					called = true;
					remove();
					if (cancelled) callHook(onLeaveCancelled, [el]);
					else callHook(onAfterLeave, [el]);
					el[leaveCbKey] = void 0;
					if (leavingVNodesCache[key2] === vnode) delete leavingVNodesCache[key2];
				};
				const done = el[leaveCbKey].bind(null, false);
				leavingVNodesCache[key2] = vnode;
				if (onLeave) callAsyncHook(onLeave, [el, done]);
				else done();
			},
			clone(vnode2) {
				const cloned = resolveTransitionHooks(vnode2, props, state, instance);
				cloned.afterLeave = () => {
					if (hooks.afterLeave) hooks.afterLeave();
				};
				cloned.delayLeave = (el, earlyRemove, delayedLeave) => {
					if (hooks.delayLeave) hooks.delayLeave(el, earlyRemove, delayedLeave);
					else delayedLeave();
				};
				cloned.delayedLeave = () => {
					if (hooks.delayedLeave) hooks.delayedLeave();
				};
				return cloned;
			}
		};
		return hooks;
	}
	function emptyPlaceholder(vnode) {
		if (isKeepAlive(vnode)) {
			vnode = cloneVNode(vnode);
			vnode.children = null;
			return vnode;
		}
	}
	function getInnerChild$1(vnode) {
		if (!isKeepAlive(vnode)) {
			if (isTeleport(vnode.type) && vnode.children) return findNonCommentChild(vnode.children);
			return vnode;
		}
		if (vnode.component) return vnode.component.subTree;
		const { shapeFlag, children } = vnode;
		if (children) {
			if (shapeFlag & 16) return children[0];
			if (shapeFlag & 32 && isFunction(children.default)) return children.default();
		}
	}
	function setTransitionHooks(vnode, hooks) {
		if (vnode.shapeFlag & 6 && vnode.component) {
			vnode.transition = hooks;
			const subTree = vnode.component.subTree;
			setTransitionHooks(isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree, hooks);
		} else if (vnode.shapeFlag & 128) {
			const suspense = vnode.suspense;
			if (suspense) {
				const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
				if (branch) setTransitionHooks(branch, hooks.clone(branch));
			} else {
				vnode.ssContent.transition = hooks.clone(vnode.ssContent);
				vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
			}
		} else {
			vnode.transition = hooks;
			if (vnode.type === Fragment && isArray(vnode.children)) {
				const child = filterSingleRoot(vnode.children, false);
				if (child) setTransitionHooks(child, hooks);
			}
		}
	}
	function getTransitionRawChildren(children, keepComment = false, parentKey) {
		let ret = [];
		let keyedFragmentCount = 0;
		for (let i = 0; i < children.length; i++) {
			let child = children[i];
			const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
			if (child.type === Fragment) {
				if (child.patchFlag & 128) keyedFragmentCount++;
				ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key));
			} else if (keepComment || child.type !== Comment) ret.push(key != null ? cloneVNode(child, { key }) : child);
		}
		if (keyedFragmentCount > 1) for (let i = 0; i < ret.length; i++) ret[i].patchFlag = -2;
		return ret;
	}
	function getTransitionRoot(vnode) {
		if (vnode.component) return getTransitionRoot(vnode.component.subTree);
		if (vnode.type === Fragment) {
			const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
			return child ? getTransitionRoot(child) : void 0;
		}
		if (vnode.type !== Comment) return vnode;
	}
	function defineComponent(options, extraOptions) {
		return isFunction(options) ? (() => extend({ name: options.name }, extraOptions, { setup: options }))() : options;
	}
	function markAsyncBoundary(instance) {
		instance.ids = [
			instance.ids[0] + instance.ids[2]++ + "-",
			0,
			0
		];
	}
	function useTemplateRef(key) {
		const i = getCurrentInstance();
		const r = shallowRef(null);
		if (i) {
			const refs = i.refs === EMPTY_OBJ ? i.refs = {} : i.refs;
			Object.defineProperty(refs, key, {
				enumerable: true,
				get: () => r.value,
				set: (val) => r.value = val
			});
		}
		return r;
	}
	function isTemplateRefKey(refs, key) {
		let desc;
		return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
	}
	var pendingSetRefMap = new WeakMap();
	function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
		if (isArray(rawRef)) {
			rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
			return;
		}
		if (isAsyncWrapper(vnode) && !isUnmount) {
			if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
			return;
		}
		const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
		const value = isUnmount ? null : refValue;
		const { i: owner, r: ref } = rawRef;
		const oldRef = oldRawRef && oldRawRef.r;
		const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
		const setupState = owner.setupState;
		const rawSetupState = toRaw(setupState);
		const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
			if (isTemplateRefKey(refs, key)) return false;
			return hasOwn(rawSetupState, key);
		};
		const canSetRef = (ref2, key) => {
			if (key && isTemplateRefKey(refs, key)) return false;
			return true;
		};
		if (oldRef != null && oldRef !== ref) {
			invalidatePendingSetRef(oldRawRef);
			if (isString(oldRef)) {
				refs[oldRef] = null;
				if (canSetSetupRef(oldRef)) setupState[oldRef] = null;
			} else if (isRef(oldRef)) {
				const oldRawRefAtom = oldRawRef;
				if (canSetRef(oldRef, oldRawRefAtom.k)) oldRef.value = null;
				if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
			}
		}
		if (isFunction(ref)) callWithErrorHandling(ref, owner, 12, [value, refs]);
		else {
			const _isString = isString(ref);
			const _isRef = isRef(ref);
			if (_isString || _isRef) {
				const doSet = () => {
					if (rawRef.f) {
						const existing = _isString ? canSetSetupRef(ref) ? setupState[ref] : refs[ref] : canSetRef(ref) || !rawRef.k ? ref.value : refs[rawRef.k];
						if (isUnmount) isArray(existing) && remove(existing, refValue);
						else if (!isArray(existing)) {
							if (_isString) {
								refs[ref] = [refValue];
								if (canSetSetupRef(ref)) setupState[ref] = refs[ref];
							} else {
								const newVal = [refValue];
								if (canSetRef(ref, rawRef.k)) ref.value = newVal;
								if (rawRef.k) refs[rawRef.k] = newVal;
							}
						} else if (!existing.includes(refValue)) existing.push(refValue);
					} else if (_isString) {
						refs[ref] = value;
						if (canSetSetupRef(ref)) setupState[ref] = value;
					} else if (_isRef) {
						if (canSetRef(ref, rawRef.k)) ref.value = value;
						if (rawRef.k) refs[rawRef.k] = value;
					}
				};
				if (value) {
					const job = () => {
						doSet();
						pendingSetRefMap.delete(rawRef);
					};
					job.id = -1;
					pendingSetRefMap.set(rawRef, job);
					queuePostRenderEffect(job, parentSuspense);
				} else {
					invalidatePendingSetRef(rawRef);
					doSet();
				}
			}
		}
	}
	function invalidatePendingSetRef(rawRef) {
		const pendingSetRef = pendingSetRefMap.get(rawRef);
		if (pendingSetRef) {
			pendingSetRef.flags |= 8;
			pendingSetRefMap.delete(rawRef);
		}
	}
	getGlobalThis().requestIdleCallback;
	getGlobalThis().cancelIdleCallback;
	var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
	var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
	function onActivated(hook, target) {
		registerKeepAliveHook(hook, "a", target);
	}
	function onDeactivated(hook, target) {
		registerKeepAliveHook(hook, "da", target);
	}
	function registerKeepAliveHook(hook, type, target = currentInstance) {
		const wrappedHook = hook.__wdc || (hook.__wdc = () => {
			let current = target;
			while (current) {
				if (current.isDeactivated) return;
				current = current.parent;
			}
			return hook();
		});
		injectHook(type, wrappedHook, target);
		if (target) {
			let current = target.parent;
			while (current && current.parent) {
				if (isKeepAlive(current.parent.vnode)) injectToKeepAliveRoot(wrappedHook, type, target, current);
				current = current.parent;
			}
		}
	}
	function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
		const injected = injectHook(type, hook, keepAliveRoot, true);
		const removal = injectHook("um", () => remove(keepAliveRoot[type], injected), target);
		removal.flags = 16;
	}
	function injectHook(type, hook, target = currentInstance, prepend = false) {
		if (target) {
			const hooks = target[type] || (target[type] = []);
			const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
				pauseTracking();
				const reset = setCurrentInstance(target);
				const res = callWithAsyncErrorHandling(hook, target, type, args);
				reset();
				resetTracking();
				return res;
			});
			if (prepend) hooks.unshift(wrappedHook);
			else hooks.push(wrappedHook);
			return wrappedHook;
		}
	}
	var createHook = (lifecycle) => (hook, target = currentInstance) => {
		if (!isInSSRComponentSetup || lifecycle === "sp") injectHook(lifecycle, (...args) => hook(...args), target);
	};
	var onBeforeMount = createHook("bm");
	var onMounted = createHook("m");
	var onBeforeUpdate = createHook("bu");
	var onUpdated = createHook("u");
	var onBeforeUnmount = createHook("bum");
	var onUnmounted = createHook("um");
	var onServerPrefetch = createHook("sp");
	var onRenderTriggered = createHook("rtg");
	var onRenderTracked = createHook("rtc");
	function onErrorCaptured(hook, target = currentInstance) {
		injectHook("ec", hook, target);
	}
	var COMPONENTS = "components";
	function resolveComponent(name, maybeSelfReference) {
		return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
	}
	var NULL_DYNAMIC_COMPONENT = Symbol.for("v-ndc");
	function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
		const instance = currentRenderingInstance || currentInstance;
		if (instance) {
			const Component = instance.type;
			if (type === COMPONENTS) {
				const selfName = getComponentName(Component, false);
				if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) return Component;
			}
			const res = resolve(instance[type] || Component[type], name) || resolve(instance.appContext[type], name);
			if (!res && maybeSelfReference) return Component;
			return res;
		}
	}
	function resolve(registry, name) {
		return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
	}
	function renderList(source, renderItem, cache, index) {
		let ret;
		const cached = cache && cache[index];
		const sourceIsArray = isArray(source);
		if (sourceIsArray || isString(source)) {
			const sourceIsReactiveArray = sourceIsArray && isReactive(source);
			let needsWrap = false;
			let isReadonlySource = false;
			if (sourceIsReactiveArray) {
				needsWrap = !isShallow(source);
				isReadonlySource = isReadonly(source);
				source = shallowReadArray(source);
			}
			ret = new Array(source.length);
			for (let i = 0, l = source.length; i < l; i++) ret[i] = renderItem(needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i], i, void 0, cached && cached[i]);
		} else if (typeof source === "number") {
			if (!Number.isInteger(source) || source < 0) ret = [];
			else {
				ret = new Array(source);
				for (let i = 0; i < source; i++) ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
			}
		} else if (isObject(source)) {
			if (source[Symbol.iterator]) ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
			else {
				const keys = Object.keys(source);
				ret = new Array(keys.length);
				for (let i = 0, l = keys.length; i < l; i++) {
					const key = keys[i];
					ret[i] = renderItem(source[key], key, i, cached && cached[i]);
				}
			}
		} else ret = [];
		if (cache) cache[index] = ret;
		return ret;
	}
	var getPublicInstance = (i) => {
		if (!i) return null;
		if (isStatefulComponent(i)) return getComponentPublicInstance(i);
		return getPublicInstance(i.parent);
	};
	var publicPropertiesMap = extend(Object.create(null), {
		$: (i) => i,
		$el: (i) => i.vnode.el,
		$data: (i) => i.data,
		$props: (i) => i.props,
		$attrs: (i) => i.attrs,
		$slots: (i) => i.slots,
		$refs: (i) => i.refs,
		$parent: (i) => getPublicInstance(i.parent),
		$root: (i) => getPublicInstance(i.root),
		$host: (i) => i.ce,
		$emit: (i) => i.emit,
		$options: (i) => resolveMergedOptions(i),
		$forceUpdate: (i) => i.f || (i.f = () => {
			queueJob(i.update);
		}),
		$nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
		$watch: (i) => instanceWatch.bind(i)
	});
	var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
	var PublicInstanceProxyHandlers = {
		get({ _: instance }, key) {
			if (key === "__v_skip") return true;
			const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
			if (key[0] !== "$") {
				const n = accessCache[key];
				if (n !== void 0) switch (n) {
					case 1: return setupState[key];
					case 2: return data[key];
					case 4: return ctx[key];
					case 3: return props[key];
				}
				else if (hasSetupBinding(setupState, key)) {
					accessCache[key] = 1;
					return setupState[key];
				} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
					accessCache[key] = 2;
					return data[key];
				} else if (hasOwn(props, key)) {
					accessCache[key] = 3;
					return props[key];
				} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
					accessCache[key] = 4;
					return ctx[key];
				} else if (shouldCacheAccess) accessCache[key] = 0;
			}
			const publicGetter = publicPropertiesMap[key];
			let cssModule, globalProperties;
			if (publicGetter) {
				if (key === "$attrs") track(instance.attrs, "get", "");
				return publicGetter(instance);
			} else if ((cssModule = type.__cssModules) && (cssModule = cssModule[key])) return cssModule;
			else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
				accessCache[key] = 4;
				return ctx[key];
			} else if (globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)) return globalProperties[key];
		},
		set({ _: instance }, key, value) {
			const { data, setupState, ctx } = instance;
			if (hasSetupBinding(setupState, key)) {
				setupState[key] = value;
				return true;
			} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
				data[key] = value;
				return true;
			} else if (hasOwn(instance.props, key)) return false;
			if (key[0] === "$" && key.slice(1) in instance) return false;
			else ctx[key] = value;
			return true;
		},
		has({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
			let cssModules;
			return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
		},
		defineProperty(target, key, descriptor) {
			if (descriptor.get != null) target._.accessCache[key] = 0;
			else if (hasOwn(descriptor, "value")) this.set(target, key, descriptor.value, null);
			return Reflect.defineProperty(target, key, descriptor);
		}
	};
	function normalizePropsOrEmits(props) {
		return isArray(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
	}
	var shouldCacheAccess = true;
	function applyOptions(instance) {
		const options = resolveMergedOptions(instance);
		const publicThis = instance.proxy;
		const ctx = instance.ctx;
		shouldCacheAccess = false;
		if (options.beforeCreate) callHook$1(options.beforeCreate, instance, "bc");
		const { data: dataOptions, computed: computedOptions, methods, watch: watchOptions, provide: provideOptions, inject: injectOptions, created, beforeMount, mounted, beforeUpdate, updated, activated, deactivated, beforeDestroy, beforeUnmount, destroyed, unmounted, render, renderTracked, renderTriggered, errorCaptured, serverPrefetch, expose, inheritAttrs, components, directives, filters } = options;
		const checkDuplicateProperties = null;
		if (injectOptions) resolveInjections(injectOptions, ctx, checkDuplicateProperties);
		if (methods) for (const key in methods) {
			const methodHandler = methods[key];
			if (isFunction(methodHandler)) ctx[key] = methodHandler.bind(publicThis);
		}
		if (dataOptions) {
			const data = dataOptions.call(publicThis, publicThis);
			if (!isObject(data)) {} else instance.data = reactive(data);
		}
		shouldCacheAccess = true;
		if (computedOptions) for (const key in computedOptions) {
			const opt = computedOptions[key];
			const c = computed({
				get: isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP,
				set: !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP
			});
			Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => c.value,
				set: (v) => c.value = v
			});
		}
		if (watchOptions) for (const key in watchOptions) createWatcher(watchOptions[key], ctx, publicThis, key);
		if (provideOptions) {
			const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
			Reflect.ownKeys(provides).forEach((key) => {
				provide(key, provides[key]);
			});
		}
		if (created) callHook$1(created, instance, "c");
		function registerLifecycleHook(register, hook) {
			if (isArray(hook)) hook.forEach((_hook) => register(_hook.bind(publicThis)));
			else if (hook) register(hook.bind(publicThis));
		}
		registerLifecycleHook(onBeforeMount, beforeMount);
		registerLifecycleHook(onMounted, mounted);
		registerLifecycleHook(onBeforeUpdate, beforeUpdate);
		registerLifecycleHook(onUpdated, updated);
		registerLifecycleHook(onActivated, activated);
		registerLifecycleHook(onDeactivated, deactivated);
		registerLifecycleHook(onErrorCaptured, errorCaptured);
		registerLifecycleHook(onRenderTracked, renderTracked);
		registerLifecycleHook(onRenderTriggered, renderTriggered);
		registerLifecycleHook(onBeforeUnmount, beforeUnmount);
		registerLifecycleHook(onUnmounted, unmounted);
		registerLifecycleHook(onServerPrefetch, serverPrefetch);
		if (isArray(expose)) {
			if (expose.length) {
				const exposed = instance.exposed || (instance.exposed = {});
				expose.forEach((key) => {
					Object.defineProperty(exposed, key, {
						get: () => publicThis[key],
						set: (val) => publicThis[key] = val,
						enumerable: true
					});
				});
			} else if (!instance.exposed) instance.exposed = {};
		}
		if (render && instance.render === NOOP) instance.render = render;
		if (inheritAttrs != null) instance.inheritAttrs = inheritAttrs;
		if (components) instance.components = components;
		if (directives) instance.directives = directives;
		if (serverPrefetch) markAsyncBoundary(instance);
	}
	function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
		if (isArray(injectOptions)) injectOptions = normalizeInject(injectOptions);
		for (const key in injectOptions) {
			const opt = injectOptions[key];
			let injected;
			if (isObject(opt)) {
				if ("default" in opt) injected = inject(opt.from || key, opt.default, true);
				else injected = inject(opt.from || key);
			} else injected = inject(opt);
			if (isRef(injected)) Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => injected.value,
				set: (v) => injected.value = v
			});
			else ctx[key] = injected;
		}
	}
	function callHook$1(hook, instance, type) {
		callWithAsyncErrorHandling(isArray(hook) ? hook.map((h) => h.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
	}
	function createWatcher(raw, ctx, publicThis, key) {
		let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
		if (isString(raw)) {
			const handler = ctx[raw];
			if (isFunction(handler)) watch(getter, handler);
		} else if (isFunction(raw)) watch(getter, raw.bind(publicThis));
		else if (isObject(raw)) {
			if (isArray(raw)) raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
			else {
				const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
				if (isFunction(handler)) watch(getter, handler, raw);
			}
		}
	}
	function resolveMergedOptions(instance) {
		const base = instance.type;
		const { mixins, extends: extendsOptions } = base;
		const { mixins: globalMixins, optionsCache: cache, config: { optionMergeStrategies } } = instance.appContext;
		const cached = cache.get(base);
		let resolved;
		if (cached) resolved = cached;
		else if (!globalMixins.length && !mixins && !extendsOptions) resolved = base;
		else {
			resolved = {};
			if (globalMixins.length) globalMixins.forEach((m) => mergeOptions(resolved, m, optionMergeStrategies, true));
			mergeOptions(resolved, base, optionMergeStrategies);
		}
		if (isObject(base)) cache.set(base, resolved);
		return resolved;
	}
	function mergeOptions(to, from, strats, asMixin = false) {
		const { mixins, extends: extendsOptions } = from;
		if (extendsOptions) mergeOptions(to, extendsOptions, strats, true);
		if (mixins) mixins.forEach((m) => mergeOptions(to, m, strats, true));
		for (const key in from) if (asMixin && key === "expose") {} else {
			const strat = internalOptionMergeStrats[key] || strats && strats[key];
			to[key] = strat ? strat(to[key], from[key]) : from[key];
		}
		return to;
	}
	var internalOptionMergeStrats = {
		data: mergeDataFn,
		props: mergeEmitsOrPropsOptions,
		emits: mergeEmitsOrPropsOptions,
		methods: mergeObjectOptions,
		computed: mergeObjectOptions,
		beforeCreate: mergeAsArray,
		created: mergeAsArray,
		beforeMount: mergeAsArray,
		mounted: mergeAsArray,
		beforeUpdate: mergeAsArray,
		updated: mergeAsArray,
		beforeDestroy: mergeAsArray,
		beforeUnmount: mergeAsArray,
		destroyed: mergeAsArray,
		unmounted: mergeAsArray,
		activated: mergeAsArray,
		deactivated: mergeAsArray,
		errorCaptured: mergeAsArray,
		serverPrefetch: mergeAsArray,
		components: mergeObjectOptions,
		directives: mergeObjectOptions,
		watch: mergeWatchOptions,
		provide: mergeDataFn,
		inject: mergeInject
	};
	function mergeDataFn(to, from) {
		if (!from) return to;
		if (!to) return from;
		return function mergedDataFn() {
			return extend(isFunction(to) ? to.call(this, this) : to, isFunction(from) ? from.call(this, this) : from);
		};
	}
	function mergeInject(to, from) {
		return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
	}
	function normalizeInject(raw) {
		if (isArray(raw)) {
			const res = {};
			for (let i = 0; i < raw.length; i++) res[raw[i]] = raw[i];
			return res;
		}
		return raw;
	}
	function mergeAsArray(to, from) {
		return to ? [...new Set([].concat(to, from))] : from;
	}
	function mergeObjectOptions(to, from) {
		return to ? extend(Object.create(null), to, from) : from;
	}
	function mergeEmitsOrPropsOptions(to, from) {
		if (to) {
			if (isArray(to) && isArray(from)) return [...new Set([...to, ...from])];
			return extend(Object.create(null), normalizePropsOrEmits(to), normalizePropsOrEmits(from != null ? from : {}));
		} else return from;
	}
	function mergeWatchOptions(to, from) {
		if (!to) return from;
		if (!from) return to;
		const merged = extend(Object.create(null), to);
		for (const key in from) merged[key] = mergeAsArray(to[key], from[key]);
		return merged;
	}
	function createAppContext() {
		return {
			app: null,
			config: {
				isNativeTag: NO,
				performance: false,
				globalProperties: {},
				optionMergeStrategies: {},
				errorHandler: void 0,
				warnHandler: void 0,
				compilerOptions: {}
			},
			mixins: [],
			components: {},
			directives: {},
			provides: Object.create(null),
			optionsCache: new WeakMap(),
			propsCache: new WeakMap(),
			emitsCache: new WeakMap()
		};
	}
	var uid$1 = 0;
	function createAppAPI(render, hydrate) {
		return function createApp(rootComponent, rootProps = null) {
			if (!isFunction(rootComponent)) rootComponent = extend({}, rootComponent);
			if (rootProps != null && !isObject(rootProps)) rootProps = null;
			const context = createAppContext();
			const installedPlugins = new WeakSet();
			const pluginCleanupFns = [];
			let isMounted = false;
			const app = context.app = {
				_uid: uid$1++,
				_component: rootComponent,
				_props: rootProps,
				_container: null,
				_context: context,
				_instance: null,
				version,
				get config() {
					return context.config;
				},
				set config(v) {},
				use(plugin, ...options) {
					if (installedPlugins.has(plugin)) {} else if (plugin && isFunction(plugin.install)) {
						installedPlugins.add(plugin);
						plugin.install(app, ...options);
					} else if (isFunction(plugin)) {
						installedPlugins.add(plugin);
						plugin(app, ...options);
					}
					return app;
				},
				mixin(mixin) {
					if (!context.mixins.includes(mixin)) context.mixins.push(mixin);
					return app;
				},
				component(name, component) {
					if (!component) return context.components[name];
					context.components[name] = component;
					return app;
				},
				directive(name, directive) {
					if (!directive) return context.directives[name];
					context.directives[name] = directive;
					return app;
				},
				mount(rootContainer, isHydrate, namespace) {
					if (!isMounted) {
						const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
						vnode.appContext = context;
						if (namespace === true) namespace = "svg";
						else if (namespace === false) namespace = void 0;
						if (isHydrate && hydrate) hydrate(vnode, rootContainer);
						else render(vnode, rootContainer, namespace);
						isMounted = true;
						app._container = rootContainer;
						rootContainer.__vue_app__ = app;
						return getComponentPublicInstance(vnode.component);
					}
				},
				onUnmount(cleanupFn) {
					pluginCleanupFns.push(cleanupFn);
				},
				unmount() {
					if (isMounted) {
						callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
						render(null, app._container);
						delete app._container.__vue_app__;
					}
				},
				provide(key, value) {
					context.provides[key] = value;
					return app;
				},
				runWithContext(fn) {
					const lastApp = currentApp;
					currentApp = app;
					try {
						return fn();
					} finally {
						currentApp = lastApp;
					}
				}
			};
			return app;
		};
	}
	var currentApp = null;
	var getModelModifiers = (props, modelName) => {
		return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
	};
	function emit$1(instance, event, ...rawArgs) {
		if (instance.isUnmounted) return;
		const props = instance.vnode.props || EMPTY_OBJ;
		let args = rawArgs;
		const isModelListener = event.startsWith("update:");
		const modifiers = isModelListener && getModelModifiers(props, event.slice(7));
		if (modifiers) {
			if (modifiers.trim) args = rawArgs.map((a) => isString(a) ? a.trim() : a);
			if (modifiers.number) args = args.map(looseToNumber);
		}
		let handlerName;
		let handler = props[handlerName = toHandlerKey(event)] || props[handlerName = toHandlerKey(camelize(event))];
		if (!handler && isModelListener) handler = props[handlerName = toHandlerKey(hyphenate(event))];
		if (handler) callWithAsyncErrorHandling(handler, instance, 6, args);
		const onceHandler = props[handlerName + `Once`];
		if (onceHandler) {
			if (!instance.emitted) instance.emitted = {};
			else if (instance.emitted[handlerName]) return;
			instance.emitted[handlerName] = true;
			callWithAsyncErrorHandling(onceHandler, instance, 6, args);
		}
	}
	var mixinEmitsCache = new WeakMap();
	function normalizeEmitsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
		const cached = cache.get(comp);
		if (cached !== void 0) return cached;
		const raw = comp.emits;
		let normalized = {};
		let hasExtends = false;
		if (!isFunction(comp)) {
			const extendEmits = (raw2) => {
				const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
				if (normalizedFromExtend) {
					hasExtends = true;
					extend(normalized, normalizedFromExtend);
				}
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendEmits);
			if (comp.extends) extendEmits(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendEmits);
		}
		if (!raw && !hasExtends) {
			if (isObject(comp)) cache.set(comp, null);
			return null;
		}
		if (isArray(raw)) raw.forEach((key) => normalized[key] = null);
		else extend(normalized, raw);
		if (isObject(comp)) cache.set(comp, normalized);
		return normalized;
	}
	function isEmitListener(options, key) {
		if (!options || !isOn(key)) return false;
		key = key.slice(2);
		key = key === "Once" ? key : key.replace(/Once$/, "");
		return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
	}
	function renderComponentRoot(instance) {
		const { type: Component, vnode, proxy, withProxy, propsOptions: [propsOptions], slots, attrs, emit, render, renderCache, props, data, setupState, ctx, inheritAttrs } = instance;
		const prev = setCurrentRenderingInstance(instance);
		let result;
		let fallthroughAttrs;
		try {
			if (vnode.shapeFlag & 4) {
				const proxyToUse = withProxy || proxy;
				const thisProxy = proxyToUse;
				result = normalizeVNode(render.call(thisProxy, proxyToUse, renderCache, props, setupState, data, ctx));
				fallthroughAttrs = attrs;
			} else {
				const render2 = Component;
				result = normalizeVNode(render2.length > 1 ? render2(props, {
					attrs,
					slots,
					emit
				}) : render2(props, null));
				fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
			}
		} catch (err) {
			blockStack.length = 0;
			handleError(err, instance, 1);
			result = createVNode(Comment);
		}
		let root = result;
		if (fallthroughAttrs && inheritAttrs !== false) {
			const keys = Object.keys(fallthroughAttrs);
			const { shapeFlag } = root;
			if (keys.length) {
				if (shapeFlag & 7) {
					if (propsOptions && keys.some(isModelListener)) fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
					root = cloneVNode(root, fallthroughAttrs, false, true);
				}
			}
		}
		if (vnode.dirs) {
			root = cloneVNode(root, null, false, true);
			root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
		}
		if (vnode.transition) setTransitionHooks(isTeleport(root.type) ? getInnerChild$1(root) || root : root, vnode.transition);
		result = root;
		setCurrentRenderingInstance(prev);
		return result;
	}
	function filterSingleRoot(children, recurse = true) {
		let singleRoot;
		for (let i = 0; i < children.length; i++) {
			const child = children[i];
			if (isVNode(child)) {
				if (child.type !== Comment || child.children === "v-if") {
					if (singleRoot) return;
					else singleRoot = child;
				}
			} else return;
		}
		return singleRoot;
	}
	var getFunctionalFallthrough = (attrs) => {
		let res;
		for (const key in attrs) if (key === "class" || key === "style" || isOn(key)) (res || (res = {}))[key] = attrs[key];
		return res;
	};
	var filterModelListeners = (attrs, props) => {
		const res = {};
		for (const key in attrs) if (!isModelListener(key) || !(key.slice(9) in props)) res[key] = attrs[key];
		return res;
	};
	function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
		const { props: prevProps, children: prevChildren, component } = prevVNode;
		const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
		const emits = component.emitsOptions;
		if (nextVNode.dirs || nextVNode.transition) return true;
		if (optimized && patchFlag >= 0) {
			if (patchFlag & 1024) return true;
			if (patchFlag & 16) {
				if (!prevProps) return !!nextProps;
				return hasPropsChanged(prevProps, nextProps, emits);
			} else if (patchFlag & 8) {
				const dynamicProps = nextVNode.dynamicProps;
				for (let i = 0; i < dynamicProps.length; i++) {
					const key = dynamicProps[i];
					if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) return true;
				}
			}
		} else {
			if (prevChildren || nextChildren) {
				if (!nextChildren || !nextChildren.$stable) return true;
			}
			if (prevProps === nextProps) return false;
			if (!prevProps) return !!nextProps;
			if (!nextProps) return true;
			return hasPropsChanged(prevProps, nextProps, emits);
		}
		return false;
	}
	function hasPropsChanged(prevProps, nextProps, emitsOptions) {
		const nextKeys = Object.keys(nextProps);
		if (nextKeys.length !== Object.keys(prevProps).length) return true;
		for (let i = 0; i < nextKeys.length; i++) {
			const key = nextKeys[i];
			if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) return true;
		}
		return false;
	}
	function hasPropValueChanged(nextProps, prevProps, key) {
		const nextProp = nextProps[key];
		const prevProp = prevProps[key];
		if (key === "style" && isObject(nextProp) && isObject(prevProp)) return !looseEqual(nextProp, prevProp);
		return nextProp !== prevProp;
	}
	function updateHOCHostEl({ vnode, parent, suspense }, el) {
		while (parent) {
			const root = parent.subTree;
			if (root.suspense && root.suspense.activeBranch === vnode) {
				root.suspense.vnode.el = root.el = el;
				vnode = root;
			}
			if (root === vnode) {
				(vnode = parent.vnode).el = el;
				parent = parent.parent;
			} else break;
		}
		if (suspense && suspense.activeBranch === vnode) suspense.vnode.el = el;
	}
	var internalObjectProto = {};
	var createInternalObject = () => Object.create(internalObjectProto);
	var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
	function initProps(instance, rawProps, isStateful, isSSR = false) {
		const props = {};
		const attrs = createInternalObject();
		instance.propsDefaults = Object.create(null);
		setFullProps(instance, rawProps, props, attrs);
		for (const key in instance.propsOptions[0]) if (!(key in props)) props[key] = void 0;
		if (isStateful) instance.props = isSSR ? props : shallowReactive(props);
		else if (!instance.type.props) instance.props = attrs;
		else instance.props = props;
		instance.attrs = attrs;
	}
	function updateProps(instance, rawProps, rawPrevProps, optimized) {
		const { props, attrs, vnode: { patchFlag } } = instance;
		const rawCurrentProps = toRaw(props);
		const [options] = instance.propsOptions;
		let hasAttrsChanged = false;
		if ((optimized || patchFlag > 0) && !(patchFlag & 16)) {
			if (patchFlag & 8) {
				const propsToUpdate = instance.vnode.dynamicProps;
				for (let i = 0; i < propsToUpdate.length; i++) {
					let key = propsToUpdate[i];
					if (isEmitListener(instance.emitsOptions, key)) continue;
					const value = rawProps[key];
					if (options) {
						if (hasOwn(attrs, key)) {
							if (value !== attrs[key]) {
								attrs[key] = value;
								hasAttrsChanged = true;
							}
						} else {
							const camelizedKey = camelize(key);
							props[camelizedKey] = resolvePropValue(options, rawCurrentProps, camelizedKey, value, instance, false);
						}
					} else if (value !== attrs[key]) {
						attrs[key] = value;
						hasAttrsChanged = true;
					}
				}
			}
		} else {
			if (setFullProps(instance, rawProps, props, attrs)) hasAttrsChanged = true;
			let kebabKey;
			for (const key in rawCurrentProps) if (!rawProps || !hasOwn(rawProps, key) && ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
				if (options) {
					if (rawPrevProps && (rawPrevProps[key] !== void 0 || rawPrevProps[kebabKey] !== void 0)) props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, true);
				} else delete props[key];
			}
			if (attrs !== rawCurrentProps) {
				for (const key in attrs) if (!rawProps || !hasOwn(rawProps, key) && true) {
					delete attrs[key];
					hasAttrsChanged = true;
				}
			}
		}
		if (hasAttrsChanged) trigger(instance.attrs, "set", "");
	}
	function setFullProps(instance, rawProps, props, attrs) {
		const [options, needCastKeys] = instance.propsOptions;
		let hasAttrsChanged = false;
		let rawCastValues;
		if (rawProps) for (let key in rawProps) {
			if (isReservedProp(key)) continue;
			const value = rawProps[key];
			let camelKey;
			if (options && hasOwn(options, camelKey = camelize(key))) {
				if (!needCastKeys || !needCastKeys.includes(camelKey)) props[camelKey] = value;
				else (rawCastValues || (rawCastValues = {}))[camelKey] = value;
			} else if (!isEmitListener(instance.emitsOptions, key)) {
				if (!(key in attrs) || value !== attrs[key]) {
					attrs[key] = value;
					hasAttrsChanged = true;
				}
			}
		}
		if (needCastKeys) {
			const rawCurrentProps = toRaw(props);
			const castValues = rawCastValues || EMPTY_OBJ;
			for (let i = 0; i < needCastKeys.length; i++) {
				const key = needCastKeys[i];
				props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn(castValues, key));
			}
		}
		return hasAttrsChanged;
	}
	function resolvePropValue(options, props, key, value, instance, isAbsent) {
		const opt = options[key];
		if (opt != null) {
			const hasDefault = hasOwn(opt, "default");
			if (hasDefault && value === void 0) {
				const defaultValue = opt.default;
				if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
					const { propsDefaults } = instance;
					if (key in propsDefaults) value = propsDefaults[key];
					else {
						const reset = setCurrentInstance(instance);
						value = propsDefaults[key] = defaultValue.call(null, props);
						reset();
					}
				} else value = defaultValue;
				if (instance.ce) instance.ce._setProp(key, value);
			}
			if (opt[0]) {
				if (isAbsent && !hasDefault) value = false;
				else if (opt[1] && (value === "" || value === hyphenate(key))) value = true;
			}
		}
		return value;
	}
	var mixinPropsCache = new WeakMap();
	function normalizePropsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinPropsCache : appContext.propsCache;
		const cached = cache.get(comp);
		if (cached) return cached;
		const raw = comp.props;
		const normalized = {};
		const needCastKeys = [];
		let hasExtends = false;
		if (!isFunction(comp)) {
			const extendProps = (raw2) => {
				hasExtends = true;
				const [props, keys] = normalizePropsOptions(raw2, appContext, true);
				extend(normalized, props);
				if (keys) needCastKeys.push(...keys);
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendProps);
			if (comp.extends) extendProps(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendProps);
		}
		if (!raw && !hasExtends) {
			if (isObject(comp)) cache.set(comp, EMPTY_ARR);
			return EMPTY_ARR;
		}
		if (isArray(raw)) for (let i = 0; i < raw.length; i++) {
			const normalizedKey = camelize(raw[i]);
			if (validatePropName(normalizedKey)) normalized[normalizedKey] = EMPTY_OBJ;
		}
		else if (raw) for (const key in raw) {
			const normalizedKey = camelize(key);
			if (validatePropName(normalizedKey)) {
				const opt = raw[key];
				const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
				const propType = prop.type;
				let shouldCast = false;
				let shouldCastTrue = true;
				if (isArray(propType)) for (let index = 0; index < propType.length; ++index) {
					const type = propType[index];
					const typeName = isFunction(type) && type.name;
					if (typeName === "Boolean") {
						shouldCast = true;
						break;
					} else if (typeName === "String") shouldCastTrue = false;
				}
				else shouldCast = isFunction(propType) && propType.name === "Boolean";
				prop[0] = shouldCast;
				prop[1] = shouldCastTrue;
				if (shouldCast || hasOwn(prop, "default")) needCastKeys.push(normalizedKey);
			}
		}
		const res = [normalized, needCastKeys];
		if (isObject(comp)) cache.set(comp, res);
		return res;
	}
	function validatePropName(key) {
		if (key[0] !== "$" && !isReservedProp(key)) return true;
		return false;
	}
	var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
	var normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
	var normalizeSlot = (key, rawSlot, ctx) => {
		if (rawSlot._n) return rawSlot;
		const normalized = withCtx((...args) => {
			return normalizeSlotValue(rawSlot(...args));
		}, ctx);
		normalized._c = false;
		return normalized;
	};
	var normalizeObjectSlots = (rawSlots, slots, instance) => {
		const ctx = rawSlots._ctx;
		for (const key in rawSlots) {
			if (isInternalKey(key)) continue;
			const value = rawSlots[key];
			if (isFunction(value)) slots[key] = normalizeSlot(key, value, ctx);
			else if (value != null) {
				const normalized = normalizeSlotValue(value);
				slots[key] = () => normalized;
			}
		}
	};
	var normalizeVNodeSlots = (instance, children) => {
		const normalized = normalizeSlotValue(children);
		instance.slots.default = () => normalized;
	};
	var assignSlots = (slots, children, optimized) => {
		for (const key in children) if (optimized || !isInternalKey(key)) slots[key] = children[key];
	};
	var initSlots = (instance, children, optimized) => {
		const slots = instance.slots = createInternalObject();
		if (instance.vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				assignSlots(slots, children, optimized);
				if (optimized) def(slots, "_", type, true);
			} else normalizeObjectSlots(children, slots);
		} else if (children) normalizeVNodeSlots(instance, children);
	};
	var updateSlots = (instance, children, optimized) => {
		const { vnode, slots } = instance;
		let needDeletionCheck = true;
		let deletionComparisonTarget = EMPTY_OBJ;
		if (vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				if (optimized && type === 1) needDeletionCheck = false;
				else assignSlots(slots, children, optimized);
			} else {
				needDeletionCheck = !children.$stable;
				normalizeObjectSlots(children, slots);
			}
			deletionComparisonTarget = children;
		} else if (children) {
			normalizeVNodeSlots(instance, children);
			deletionComparisonTarget = { default: 1 };
		}
		if (needDeletionCheck) {
			for (const key in slots) if (!isInternalKey(key) && deletionComparisonTarget[key] == null) delete slots[key];
		}
	};
	var queuePostRenderEffect = queueEffectWithSuspense;
	function createRenderer(options) {
		return baseCreateRenderer(options);
	}
	function baseCreateRenderer(options, createHydrationFns) {
		const target = getGlobalThis();
		target.__VUE__ = true;
		const { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options;
		const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
			if (n1 === n2) return;
			if (n1 && !isSameVNodeType(n1, n2)) {
				anchor = getNextHostNode(n1);
				unmount(n1, parentComponent, parentSuspense, true);
				n1 = null;
			}
			if (n2.patchFlag === -2) {
				optimized = false;
				n2.dynamicChildren = null;
			}
			if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
				if (n2.dynamicChildren === EMPTY_ARR) n2.dynamicChildren = [];
				n2.dynamicChildren.hasOnce = true;
			}
			const { type, ref, shapeFlag } = n2;
			switch (type) {
				case Text:
					processText(n1, n2, container, anchor);
					break;
				case Comment:
					processCommentNode(n1, n2, container, anchor);
					break;
				case Static:
					if (n1 == null) mountStaticNode(n2, container, anchor, namespace);
					break;
				case Fragment:
					processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					break;
				default: if (shapeFlag & 1) processElement(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 6) processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 64) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
				else if (shapeFlag & 128) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
			}
			if (ref != null && parentComponent) setRef(ref, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
			else if (ref == null && n1 && n1.ref != null) setRef(n1.ref, null, parentSuspense, n1, true);
		};
		const processText = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
			else {
				const el = n2.el = n1.el;
				if (n2.children !== n1.children) hostSetText(el, n2.children);
			}
		};
		const processCommentNode = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor);
			else n2.el = n1.el;
		};
		const mountStaticNode = (n2, container, anchor, namespace) => {
			[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace, n2.el, n2.anchor);
		};
		const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostInsert(el, container, nextSibling);
				el = next;
			}
			hostInsert(anchor, container, nextSibling);
		};
		const removeStaticNode = ({ el, anchor }) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostRemove(el);
				el = next;
			}
			hostRemove(anchor);
		};
		const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			if (n2.type === "svg") namespace = "svg";
			else if (n2.type === "math") namespace = "mathml";
			if (n1 == null) mountElement(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else {
				const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
				try {
					if (customElement) customElement._beginPatch();
					patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				} finally {
					if (customElement) customElement._endPatch();
				}
			}
		};
		const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let el;
			let vnodeHook;
			const { props, shapeFlag, transition, dirs } = vnode;
			el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
			if (shapeFlag & 8) hostSetElementText(el, vnode.children);
			else if (shapeFlag & 16) mountChildren(vnode.children, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(vnode, namespace), slotScopeIds, optimized);
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "created");
			setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
			if (props) {
				for (const key in props) if (key !== "value" && !isReservedProp(key)) hostPatchProp(el, key, null, props[key], namespace, parentComponent);
				if ("value" in props) hostPatchProp(el, "value", null, props.value, namespace);
				if (vnodeHook = props.onVnodeBeforeMount) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			}
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
			const needCallTransitionHooks = needTransition(parentSuspense, transition);
			if (needCallTransitionHooks) transition.beforeEnter(el);
			else if (transition && !transition.persisted) el[deferredEnterKey] = true;
			hostInsert(el, container, anchor);
			if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) queuePostRenderEffect(() => {
				try {
					vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
					needCallTransitionHooks && transition.enter(el);
					dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
				} finally {}
			}, parentSuspense);
		};
		const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
			if (scopeId) hostSetScopeId(el, scopeId);
			if (slotScopeIds) for (let i = 0; i < slotScopeIds.length; i++) hostSetScopeId(el, slotScopeIds[i]);
			if (parentComponent) {
				let subTree = parentComponent.subTree;
				if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
					const parentVNode = parentComponent.vnode;
					setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
				}
			}
		};
		const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
			for (let i = start; i < children.length; i++) {
				const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
				patch(null, child, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const el = n2.el = n1.el;
			let { patchFlag, dynamicChildren, dirs } = n2;
			patchFlag |= n1.patchFlag & 16;
			const oldProps = n1.props || EMPTY_OBJ;
			const newProps = n2.props || EMPTY_OBJ;
			let vnodeHook;
			parentComponent && toggleRecurse(parentComponent, false);
			if (vnodeHook = newProps.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
			if (dirs) invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
			parentComponent && toggleRecurse(parentComponent, true);
			if (dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)) {
				patchFlag = 0;
				optimized = false;
				dynamicChildren = null;
			}
			if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) hostSetElementText(el, "");
			if (dynamicChildren) patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds);
			else if (!optimized) patchChildren(n1, n2, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds, false);
			if (patchFlag > 0) {
				if (patchFlag & 16) patchProps(el, oldProps, newProps, parentComponent, namespace);
				else {
					if (patchFlag & 2) {
						if (oldProps.class !== newProps.class) hostPatchProp(el, "class", null, newProps.class, namespace);
					}
					if (patchFlag & 4) hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
					if (patchFlag & 8) {
						const propsToUpdate = n2.dynamicProps;
						for (let i = 0; i < propsToUpdate.length; i++) {
							const key = propsToUpdate[i];
							const prev = oldProps[key];
							const next = newProps[key];
							if (next !== prev || key === "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
						}
					}
				}
				if (patchFlag & 1) {
					if (n1.children !== n2.children) hostSetElementText(el, n2.children);
				}
			} else if (!optimized && dynamicChildren == null) patchProps(el, oldProps, newProps, parentComponent, namespace);
			if ((vnodeHook = newProps.onVnodeUpdated) || dirs) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
				dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
			}, parentSuspense);
		};
		const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
			for (let i = 0; i < newChildren.length; i++) {
				const oldVNode = oldChildren[i];
				const newVNode = newChildren[i];
				const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
				const container = oldEl && (oldVNode.type === Fragment || !isSameVNodeType(oldVNode, newVNode) || oldVNode.shapeFlag & 198) ? hostParentNode(oldEl) : fallbackContainer;
				patch(oldVNode, newVNode, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, true);
			}
		};
		const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
			if (oldProps !== newProps) {
				if (oldProps !== EMPTY_OBJ) {
					for (const key in oldProps) if (!isReservedProp(key) && !(key in newProps)) hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
				}
				for (const key in newProps) {
					if (isReservedProp(key)) continue;
					const next = newProps[key];
					const prev = oldProps[key];
					if (next !== prev && key !== "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
				}
				if ("value" in newProps) hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
			}
		};
		const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
			const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
			let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
			if (fragmentSlotScopeIds) slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
			if (n1 == null) {
				hostInsert(fragmentStartAnchor, container, anchor);
				hostInsert(fragmentEndAnchor, container, anchor);
				mountChildren(n2.children || [], container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} else if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
				patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, namespace, slotScopeIds);
				if (n2.key != null || parentComponent && n2 === parentComponent.subTree) traverseStaticChildren(n1, n2, true);
			} else patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		};
		const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			n2.slotScopeIds = slotScopeIds;
			if (n1 == null) {
				if (n2.shapeFlag & 512) parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
				else mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized);
			} else updateComponent(n1, n2, optimized);
		};
		const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
			const instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
			if (isKeepAlive(initialVNode)) instance.ctx.renderer = internals;
			setupComponent(instance, false, optimized);
			if (instance.asyncDep) {
				parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized, namespace);
				if (!initialVNode.el) {
					const placeholder = instance.subTree = createVNode(Comment);
					processCommentNode(null, placeholder, container, anchor);
					initialVNode.placeholder = placeholder.el;
				}
			} else setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized);
		};
		const updateComponent = (n1, n2, optimized) => {
			const instance = n2.component = n1.component;
			if (shouldUpdateComponent(n1, n2, optimized)) {
				if (instance.asyncDep && !instance.asyncResolved) {
					n2.el = n1.el;
					n2.placeholder = n1.placeholder;
					updateComponentPreRender(instance, n2, optimized);
					return;
				} else {
					instance.next = n2;
					instance.update();
				}
			} else {
				n2.el = n1.el;
				n2.placeholder = n1.placeholder;
				instance.vnode = n2;
			}
		};
		const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
			const componentUpdateFn = () => {
				if (!instance.isMounted) {
					let vnodeHook;
					const { el, props } = initialVNode;
					const { bm, m, parent, root, type } = instance;
					const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
					toggleRecurse(instance, false);
					if (bm) invokeArrayFns(bm);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) invokeVNodeHook(vnodeHook, parent, initialVNode);
					toggleRecurse(instance, true);
					if (el && hydrateNode) {
						const hydrateSubTree = () => {
							instance.subTree = renderComponentRoot(instance);
							hydrateNode(el, instance.subTree, instance, parentSuspense, null);
						};
						if (isAsyncWrapperVNode && type.__asyncHydrate) type.__asyncHydrate(el, instance, hydrateSubTree);
						else hydrateSubTree();
					} else {
						if (root.ce && root.ce._hasShadowRoot()) root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
						const subTree = instance.subTree = renderComponentRoot(instance);
						patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
						initialVNode.el = subTree.el;
					}
					if (m) queuePostRenderEffect(m, parentSuspense);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
						const scopedInitialVNode = initialVNode;
						queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
					}
					if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) instance.a && queuePostRenderEffect(instance.a, parentSuspense);
					instance.isMounted = true;
					initialVNode = container = anchor = null;
				} else {
					let { next, bu, u, parent, vnode } = instance;
					{
						const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
						if (unresolvedAsyncRoot) {
							if (next) {
								next.el = vnode.el;
								updateComponentPreRender(instance, next, optimized);
							}
							unresolvedAsyncRoot.asyncDep.then(() => {
								const retry = () => {
									if (instance.job.flags & 8) return;
									if (parentSuspense && parentSuspense.pendingBranch) queuePostRenderEffect(retry, parentSuspense);
									else update();
								};
								retry.flags = 48;
								queuePostRenderEffect(retry, parentSuspense);
							});
							return;
						}
					}
					let originNext = next;
					let vnodeHook;
					toggleRecurse(instance, false);
					if (next) {
						next.el = vnode.el;
						updateComponentPreRender(instance, next, optimized);
					} else next = vnode;
					if (bu) invokeArrayFns(bu);
					if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parent, next, vnode);
					toggleRecurse(instance, true);
					const nextTree = renderComponentRoot(instance);
					const prevTree = instance.subTree;
					instance.subTree = nextTree;
					patch(prevTree, nextTree, hostParentNode(prevTree.el || resolveAsyncComponentPlaceholder(prevTree)), getNextHostNode(prevTree), instance, parentSuspense, namespace);
					next.el = nextTree.el;
					if (originNext === null) updateHOCHostEl(instance, nextTree.el);
					if (u) queuePostRenderEffect(u, parentSuspense);
					if (vnodeHook = next.props && next.props.onVnodeUpdated) queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
				}
			};
			instance.scope.on();
			const effect = instance.effect = new ReactiveEffect(componentUpdateFn);
			instance.scope.off();
			const update = instance.update = effect.run.bind(effect);
			const job = instance.job = effect.runIfDirty.bind(effect);
			job.i = instance;
			job.id = instance.uid;
			effect.scheduler = () => queueJob(job);
			toggleRecurse(instance, true);
			update();
		};
		const updateComponentPreRender = (instance, nextVNode, optimized) => {
			nextVNode.component = instance;
			const prevProps = instance.vnode.props;
			instance.vnode = nextVNode;
			instance.next = null;
			updateProps(instance, nextVNode.props, prevProps, optimized);
			updateSlots(instance, nextVNode.children, optimized);
			pauseTracking();
			flushPreFlushCbs(instance);
			resetTracking();
		};
		const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
			const c1 = n1 && n1.children;
			const prevShapeFlag = n1 ? n1.shapeFlag : 0;
			const c2 = n2.children;
			const { patchFlag, shapeFlag } = n2;
			if (patchFlag > 0) {
				if (patchFlag & 128) {
					patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				} else if (patchFlag & 256) {
					patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				}
			}
			if (shapeFlag & 8) {
				if (prevShapeFlag & 16) unmountChildren(c1, parentComponent, parentSuspense);
				if (c2 !== c1) hostSetElementText(container, c2);
			} else if (prevShapeFlag & 16) {
				if (shapeFlag & 16) patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else unmountChildren(c1, parentComponent, parentSuspense, true);
			} else {
				if (prevShapeFlag & 8) hostSetElementText(container, "");
				if (shapeFlag & 16) mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			c1 = c1 || EMPTY_ARR;
			c2 = c2 || EMPTY_ARR;
			const oldLength = c1.length;
			const newLength = c2.length;
			const commonLength = Math.min(oldLength, newLength);
			let i = 0;
			for (; i < commonLength; i++) {
				const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
			if (oldLength > newLength) unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
			else mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, commonLength);
		};
		const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let i = 0;
			const l2 = c2.length;
			let e1 = c1.length - 1;
			let e2 = l2 - 1;
			while (i <= e1 && i <= e2) {
				const n1 = c1[i];
				const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				i++;
			}
			while (i <= e1 && i <= e2) {
				const n1 = c1[e1];
				const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				e1--;
				e2--;
			}
			if (i > e1) {
				if (i <= e2) {
					const nextPos = e2 + 1;
					const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
					while (i <= e2) {
						patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						i++;
					}
				}
			} else if (i > e2) while (i <= e1) {
				unmount(c1[i], parentComponent, parentSuspense, true);
				i++;
			}
			else {
				const s1 = i;
				const s2 = i;
				const keyToNewIndexMap = new Map();
				for (i = s2; i <= e2; i++) {
					const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
					if (nextChild.key != null) keyToNewIndexMap.set(nextChild.key, i);
				}
				let j;
				let patched = 0;
				const toBePatched = e2 - s2 + 1;
				let moved = false;
				let maxNewIndexSoFar = 0;
				const newIndexToOldIndexMap = new Array(toBePatched);
				for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
				for (i = s1; i <= e1; i++) {
					const prevChild = c1[i];
					if (patched >= toBePatched) {
						unmount(prevChild, parentComponent, parentSuspense, true);
						continue;
					}
					let newIndex;
					if (prevChild.key != null) newIndex = keyToNewIndexMap.get(prevChild.key);
					else for (j = s2; j <= e2; j++) if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
						newIndex = j;
						break;
					}
					if (newIndex === void 0) unmount(prevChild, parentComponent, parentSuspense, true);
					else {
						newIndexToOldIndexMap[newIndex - s2] = i + 1;
						if (newIndex >= maxNewIndexSoFar) maxNewIndexSoFar = newIndex;
						else moved = true;
						patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						patched++;
					}
				}
				const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
				j = increasingNewIndexSequence.length - 1;
				for (i = toBePatched - 1; i >= 0; i--) {
					const nextIndex = s2 + i;
					const nextChild = c2[nextIndex];
					const anchorVNode = c2[nextIndex + 1];
					const anchor = nextIndex + 1 < l2 ? anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode) : parentAnchor;
					if (newIndexToOldIndexMap[i] === 0) patch(null, nextChild, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					else if (moved) {
						if (j < 0 || i !== increasingNewIndexSequence[j]) move(nextChild, container, anchor, 2);
						else j--;
					}
				}
			}
		};
		const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
			const { el, type, transition, children, shapeFlag } = vnode;
			if (shapeFlag & 6) {
				move(vnode.component.subTree, container, anchor, moveType);
				return;
			}
			if (shapeFlag & 128) {
				vnode.suspense.move(container, anchor, moveType);
				return;
			}
			if (shapeFlag & 64) {
				type.move(vnode, container, anchor, internals);
				return;
			}
			if (type === Fragment) {
				hostInsert(el, container, anchor);
				for (let i = 0; i < children.length; i++) move(children[i], container, anchor, moveType);
				hostInsert(vnode.anchor, container, anchor);
				return;
			}
			if (type === Static) {
				moveStaticNode(vnode, container, anchor);
				return;
			}
			if (moveType !== 2 && shapeFlag & 1 && transition) {
				if (moveType === 0) {
					if (transition.persisted && !el[leaveCbKey]) hostInsert(el, container, anchor);
					else {
						transition.beforeEnter(el);
						hostInsert(el, container, anchor);
						queuePostRenderEffect(() => transition.enter(el), parentSuspense);
					}
				} else {
					const { leave, delayLeave, afterLeave } = transition;
					const remove2 = () => {
						if (vnode.ctx.isUnmounted) hostRemove(el);
						else hostInsert(el, container, anchor);
					};
					const performLeave = () => {
						const wasLeaving = el._isLeaving || !!el[leaveCbKey];
						if (el._isLeaving) el[leaveCbKey](true);
						if (transition.persisted && !wasLeaving) remove2();
						else leave(el, () => {
							remove2();
							afterLeave && afterLeave();
						});
					};
					if (delayLeave) delayLeave(el, remove2, performLeave);
					else performLeave();
				}
			} else hostInsert(el, container, anchor);
		};
		const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
			const { type, props, ref, children, dynamicChildren, shapeFlag, patchFlag, dirs, cacheIndex, memo } = vnode;
			if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) optimized = false;
			if (ref != null) {
				pauseTracking();
				setRef(ref, null, parentSuspense, vnode, true);
				resetTracking();
			}
			if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) parentComponent.renderCache[cacheIndex] = void 0;
			if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) return;
			const shouldInvokeDirs = shapeFlag & 1 && dirs;
			const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
			let vnodeHook;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			if (shapeFlag & 6) unmountComponent(vnode.component, parentSuspense, doRemove);
			else {
				if (shapeFlag & 128) {
					vnode.suspense.unmount(parentSuspense, doRemove);
					return;
				}
				if (shouldInvokeDirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
				if (shapeFlag & 64) vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
				else if (dynamicChildren && !dynamicChildren.hasOnce && (type !== Fragment || patchFlag > 0 && patchFlag & 64)) unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
				else if (type === Fragment && patchFlag & 384 || !optimized && shapeFlag & 16) unmountChildren(children, parentComponent, parentSuspense);
				if (doRemove) remove(vnode);
			}
			const shouldInvalidateMemo = memo != null && cacheIndex == null;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
				if (shouldInvalidateMemo) vnode.el = null;
			}, parentSuspense);
		};
		const remove = (vnode) => {
			const { type, el, anchor, transition } = vnode;
			const isFragment = type === Fragment;
			if (isFragment && !transition) {
				removeFragment(el, anchor);
				return;
			}
			if (type === Static) {
				removeStaticNode(vnode);
				if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
				return;
			}
			const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
			const performRemove = () => {
				if (isFragment) {
					if (hostParentNode(el)) removeFragment(el, anchor);
				} else hostRemove(el);
				if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
			};
			if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
				const { leave, delayLeave } = transition;
				const leavingEl = leavingNode.el;
				const performLeave = () => leave(leavingEl, performRemove);
				if (delayLeave) delayLeave(leavingEl, performRemove, performLeave);
				else performLeave();
			} else performRemove();
		};
		const removeFragment = (cur, end) => {
			let next;
			while (cur !== end) {
				next = hostNextSibling(cur);
				hostRemove(cur);
				cur = next;
			}
			hostRemove(end);
		};
		const unmountComponent = (instance, parentSuspense, doRemove) => {
			const { bum, scope, job, subTree, um, m, a } = instance;
			invalidateMount(m);
			invalidateMount(a);
			if (bum) invokeArrayFns(bum);
			scope.stop();
			if (job) {
				job.flags |= 8;
				unmount(subTree, instance, parentSuspense, doRemove);
			} else if (subTree) {
				subTree.transition = instance.vnode.transition;
				unmount(subTree, instance, parentSuspense, doRemove);
			}
			if (um) queuePostRenderEffect(um, parentSuspense);
			const markUnmounted = () => {
				instance.isUnmounted = true;
			};
			markUnmounted.flags = 16;
			queuePostRenderEffect(markUnmounted, parentSuspense);
		};
		const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
			for (let i = start; i < children.length; i++) unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
		};
		const getNextHostNode = (vnode) => {
			if (vnode.shapeFlag & 6) return getNextHostNode(vnode.component.subTree);
			if (vnode.shapeFlag & 128) return vnode.suspense.next();
			const el = hostNextSibling(vnode.anchor || vnode.el);
			const teleportEnd = el && el[TeleportEndKey];
			return teleportEnd ? hostNextSibling(teleportEnd) : el;
		};
		const render = (vnode, container, namespace) => {
			flushOnAppMount(() => {
				if (vnode == null) {
					if (container._vnode) unmount(container._vnode, null, null, true);
				} else patch(container._vnode || null, vnode, container, null, null, null, namespace);
				container._vnode = vnode;
			}, vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid());
		};
		const internals = {
			p: patch,
			um: unmount,
			m: move,
			r: remove,
			mt: mountComponent,
			mc: mountChildren,
			pc: patchChildren,
			pbc: patchBlockChildren,
			n: getNextHostNode,
			o: options
		};
		let hydrate;
		let hydrateNode;
		if (createHydrationFns) [hydrate, hydrateNode] = createHydrationFns(internals);
		return {
			render,
			hydrate,
			createApp: createAppAPI(render, hydrate)
		};
	}
	function resolveChildrenNamespace({ type, props }, currentNamespace) {
		return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
	}
	function toggleRecurse({ effect, job }, allowed) {
		if (allowed) {
			effect.flags |= 32;
			job.flags |= 4;
		} else {
			effect.flags &= -33;
			job.flags &= -5;
		}
	}
	function needTransition(parentSuspense, transition) {
		return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
	}
	function traverseStaticChildren(n1, n2, shallow = false) {
		const ch1 = n1.children;
		const ch2 = n2.children;
		if (isArray(ch1) && isArray(ch2)) for (let i = 0; i < ch1.length; i++) {
			const c1 = ch1[i];
			let c2 = ch2[i];
			if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
				if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
					c2 = ch2[i] = cloneIfMounted(ch2[i]);
					c2.el = c1.el;
				}
				if (!shallow && c2.patchFlag !== -2) traverseStaticChildren(c1, c2);
			}
			if (c2.type === Text) {
				if (c2.patchFlag === -1) c2 = ch2[i] = cloneIfMounted(c2);
				c2.el = c1.el;
			}
			if (c2.type === Comment && !c2.el) c2.el = c1.el;
		}
	}
	function getSequence(arr) {
		const p = arr.slice();
		const result = [0];
		let i, j, u, v, c;
		const len = arr.length;
		for (i = 0; i < len; i++) {
			const arrI = arr[i];
			if (arrI !== 0) {
				j = result[result.length - 1];
				if (arr[j] < arrI) {
					p[i] = j;
					result.push(i);
					continue;
				}
				u = 0;
				v = result.length - 1;
				while (u < v) {
					c = u + v >> 1;
					if (arr[result[c]] < arrI) u = c + 1;
					else v = c;
				}
				if (arrI < arr[result[u]]) {
					if (u > 0) p[i] = result[u - 1];
					result[u] = i;
				}
			}
		}
		u = result.length;
		v = result[u - 1];
		while (u-- > 0) {
			result[u] = v;
			v = p[v];
		}
		return result;
	}
	function locateUnresolvedAsyncRoot(instance) {
		const subComponent = instance.subTree.component;
		if (subComponent) {
			if (subComponent.asyncDep && !subComponent.asyncResolved) return subComponent;
			else return locateUnresolvedAsyncRoot(subComponent);
		}
	}
	function invalidateMount(hooks) {
		if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
	}
	function resolveAsyncComponentPlaceholder(anchorVnode) {
		if (anchorVnode.placeholder) return anchorVnode.placeholder;
		const instance = anchorVnode.component;
		if (instance) return resolveAsyncComponentPlaceholder(instance.subTree);
		const suspense = anchorVnode.suspense;
		if (suspense && suspense.activeBranch) return resolveAsyncComponentPlaceholder(suspense.activeBranch);
		return null;
	}
	var isSuspense = (type) => type.__isSuspense;
	var deferredEnterKey = Symbol("_deferredEnter");
	function queueEffectWithSuspense(fn, suspense) {
		if (suspense && suspense.pendingBranch) {
			if (isArray(fn)) suspense.effects.push(...fn);
			else suspense.effects.push(fn);
		} else queuePostFlushCb(fn);
	}
	var Fragment = Symbol.for("v-fgt");
	var Text = Symbol.for("v-txt");
	var Comment = Symbol.for("v-cmt");
	var Static = Symbol.for("v-stc");
	var blockStack = [];
	var currentBlock = null;
	function openBlock(disableTracking = false) {
		blockStack.push(currentBlock = disableTracking ? null : []);
	}
	function closeBlock() {
		blockStack.pop();
		currentBlock = blockStack[blockStack.length - 1] || null;
	}
	var isBlockTreeEnabled = 1;
	function setBlockTracking(value, inVOnce = false) {
		isBlockTreeEnabled += value;
		if (value < 0 && currentBlock && inVOnce) currentBlock.hasOnce = true;
	}
	function setupBlock(vnode) {
		vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
		closeBlock();
		if (isBlockTreeEnabled > 0 && currentBlock) currentBlock.push(vnode);
		return vnode;
	}
	function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
		return setupBlock(createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, true));
	}
	function createBlock(type, props, children, patchFlag, dynamicProps) {
		return setupBlock(createVNode(type, props, children, patchFlag, dynamicProps, true));
	}
	function isVNode(value) {
		return value ? value.__v_isVNode === true : false;
	}
	function isSameVNodeType(n1, n2) {
		return n1.type === n2.type && n1.key === n2.key;
	}
	var normalizeKey = ({ key }) => key != null ? key : null;
	var normalizeRef = ({ ref, ref_key, ref_for }) => {
		if (typeof ref === "number") ref = "" + ref;
		return ref != null ? isString(ref) || isRef(ref) || isFunction(ref) ? {
			i: currentRenderingInstance,
			r: ref,
			k: ref_key,
			f: !!ref_for
		} : ref : null;
	};
	function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
		const vnode = {
			__v_isVNode: true,
			__v_skip: true,
			type,
			props,
			key: props && normalizeKey(props),
			ref: props && normalizeRef(props),
			scopeId: currentScopeId,
			slotScopeIds: null,
			children,
			component: null,
			suspense: null,
			ssContent: null,
			ssFallback: null,
			dirs: null,
			transition: null,
			el: null,
			anchor: null,
			target: null,
			targetStart: null,
			targetAnchor: null,
			staticCount: 0,
			shapeFlag,
			patchFlag,
			dynamicProps,
			dynamicChildren: null,
			appContext: null,
			ctx: currentRenderingInstance
		};
		if (needFullChildrenNormalization) {
			normalizeChildren(vnode, children);
			if (shapeFlag & 128) type.normalize(vnode);
		} else if (children) vnode.shapeFlag |= isString(children) ? 8 : 16;
		if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32) currentBlock.push(vnode);
		return vnode;
	}
	var createVNode = _createVNode;
	function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
		if (!type || type === NULL_DYNAMIC_COMPONENT) type = Comment;
		if (isVNode(type)) {
			const cloned = cloneVNode(type, props, true);
			if (children) normalizeChildren(cloned, children);
			if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
				if (cloned.shapeFlag & 6) currentBlock[currentBlock.indexOf(type)] = cloned;
				else currentBlock.push(cloned);
			}
			cloned.patchFlag = -2;
			return cloned;
		}
		if (isClassComponent(type)) type = type.__vccOpts;
		if (props) {
			props = guardReactiveProps(props);
			let { class: klass, style } = props;
			if (klass && !isString(klass)) props.class = normalizeClass(klass);
			if (isObject(style)) {
				if (isProxy(style) && !isArray(style)) style = extend({}, style);
				props.style = normalizeStyle(style);
			}
		}
		const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
		return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
	}
	function guardReactiveProps(props) {
		if (!props) return null;
		if (isProxy(props)) return extend({}, props);
		return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
	}
	function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
		const { props, ref, patchFlag, children, transition } = vnode;
		const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
		const cloned = {
			__v_isVNode: true,
			__v_skip: true,
			type: vnode.type,
			props: mergedProps,
			key: mergedProps && normalizeKey(mergedProps),
			ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
			scopeId: vnode.scopeId,
			slotScopeIds: vnode.slotScopeIds,
			children,
			target: vnode.target,
			targetStart: vnode.targetStart,
			targetAnchor: vnode.targetAnchor,
			staticCount: vnode.staticCount,
			shapeFlag: vnode.shapeFlag,
			patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
			dynamicProps: vnode.dynamicProps,
			dynamicChildren: vnode.dynamicChildren,
			appContext: vnode.appContext,
			dirs: vnode.dirs,
			transition,
			component: vnode.component,
			suspense: vnode.suspense,
			ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
			ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
			placeholder: vnode.placeholder,
			el: vnode.el,
			anchor: vnode.anchor,
			ctx: vnode.ctx,
			ce: vnode.ce,
			cacheIndex: vnode.cacheIndex
		};
		if (transition && cloneTransition) setTransitionHooks(cloned, transition.clone(cloned));
		return cloned;
	}
	function createTextVNode(text = " ", flag = 0) {
		return createVNode(Text, null, text, flag);
	}
	function createStaticVNode(content, numberOfNodes) {
		const vnode = createVNode(Static, null, content);
		vnode.staticCount = numberOfNodes;
		return vnode;
	}
	function createCommentVNode(text = "", asBlock = false) {
		return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
	}
	function normalizeVNode(child) {
		if (child == null || typeof child === "boolean") return createVNode(Comment);
		else if (isArray(child)) return createVNode(Fragment, null, child.slice());
		else if (isVNode(child)) return cloneIfMounted(child);
		else return createVNode(Text, null, String(child));
	}
	function cloneIfMounted(child) {
		return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
	}
	function normalizeChildren(vnode, children) {
		let type = 0;
		const { shapeFlag } = vnode;
		if (children == null) children = null;
		else if (isArray(children)) type = 16;
		else if (typeof children === "object") {
			if (shapeFlag & 65) {
				const slot = children.default;
				if (slot) {
					slot._c && (slot._d = false);
					normalizeChildren(vnode, slot());
					slot._c && (slot._d = true);
				}
				return;
			} else {
				type = 32;
				const slotFlag = children._;
				if (!slotFlag && !isInternalObject(children)) children._ctx = currentRenderingInstance;
				else if (slotFlag === 3 && currentRenderingInstance) {
					if (currentRenderingInstance.slots._ === 1) children._ = 1;
					else {
						children._ = 2;
						vnode.patchFlag |= 1024;
					}
				}
			}
		} else if (isFunction(children)) {
			if (shapeFlag & 65) {
				normalizeChildren(vnode, { default: children });
				return;
			}
			children = {
				default: children,
				_ctx: currentRenderingInstance
			};
			type = 32;
		} else {
			children = String(children);
			if (shapeFlag & 64) {
				type = 16;
				children = [createTextVNode(children)];
			} else type = 8;
		}
		vnode.children = children;
		vnode.shapeFlag |= type;
	}
	function mergeProps(...args) {
		const ret = {};
		for (let i = 0; i < args.length; i++) {
			const toMerge = args[i];
			for (const key in toMerge) if (key === "class") {
				if (ret.class !== toMerge.class) ret.class = normalizeClass([ret.class, toMerge.class]);
			} else if (key === "style") ret.style = normalizeStyle([ret.style, toMerge.style]);
			else if (isOn(key)) {
				const existing = ret[key];
				const incoming = toMerge[key];
				if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) ret[key] = existing ? [].concat(existing, incoming) : incoming;
				else if (incoming == null && existing == null && !isModelListener(key)) ret[key] = incoming;
			} else if (key !== "") ret[key] = toMerge[key];
		}
		return ret;
	}
	function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
		callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
	}
	var emptyAppContext = createAppContext();
	var uid = 0;
	function getNextUid() {
		return uid;
	}
	function createComponentInstance(vnode, parent, suspense) {
		const type = vnode.type;
		const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
		const instance = {
			uid: uid++,
			vnode,
			type,
			parent,
			appContext,
			root: null,
			next: null,
			subTree: null,
			effect: null,
			update: null,
			job: null,
			scope: new EffectScope(true),
			render: null,
			proxy: null,
			exposed: null,
			exposeProxy: null,
			withProxy: null,
			provides: parent ? parent.provides : Object.create(appContext.provides),
			ids: parent ? parent.ids : [
				"",
				0,
				0
			],
			accessCache: null,
			renderCache: [],
			components: null,
			directives: null,
			propsOptions: normalizePropsOptions(type, appContext),
			emitsOptions: normalizeEmitsOptions(type, appContext),
			emit: null,
			emitted: null,
			propsDefaults: EMPTY_OBJ,
			inheritAttrs: type.inheritAttrs,
			ctx: EMPTY_OBJ,
			data: EMPTY_OBJ,
			props: EMPTY_OBJ,
			attrs: EMPTY_OBJ,
			slots: EMPTY_OBJ,
			refs: EMPTY_OBJ,
			setupState: EMPTY_OBJ,
			setupContext: null,
			suspense,
			suspenseId: suspense ? suspense.pendingId : 0,
			asyncDep: null,
			asyncResolved: false,
			isMounted: false,
			isUnmounted: false,
			isDeactivated: false,
			bc: null,
			c: null,
			bm: null,
			m: null,
			bu: null,
			u: null,
			um: null,
			bum: null,
			da: null,
			a: null,
			rtg: null,
			rtc: null,
			ec: null,
			sp: null
		};
		instance.ctx = { _: instance };
		instance.root = parent ? parent.root : instance;
		instance.emit = emit$1.bind(null, instance);
		if (vnode.ce) vnode.ce(instance);
		return instance;
	}
	var currentInstance = null;
	var getCurrentInstance = () => currentInstance || currentRenderingInstance;
	var internalSetCurrentInstance;
	var setInSSRSetupState;
	{
		const g = getGlobalThis();
		const registerGlobalSetter = (key, setter) => {
			let setters;
			if (!(setters = g[key])) setters = g[key] = [];
			setters.push(setter);
			return (v) => {
				if (setters.length > 1) setters.forEach((set) => set(v));
				else setters[0](v);
			};
		};
		internalSetCurrentInstance = registerGlobalSetter(`__VUE_INSTANCE_SETTERS__`, (v) => currentInstance = v);
		setInSSRSetupState = registerGlobalSetter(`__VUE_SSR_SETTERS__`, (v) => isInSSRComponentSetup = v);
	}
	var setCurrentInstance = (instance) => {
		const prev = currentInstance;
		internalSetCurrentInstance(instance);
		instance.scope.on();
		return () => {
			instance.scope.off();
			internalSetCurrentInstance(prev);
		};
	};
	var unsetCurrentInstance = () => {
		currentInstance && currentInstance.scope.off();
		internalSetCurrentInstance(null);
	};
	function isStatefulComponent(instance) {
		return instance.vnode.shapeFlag & 4;
	}
	var isInSSRComponentSetup = false;
	function setupComponent(instance, isSSR = false, optimized = false) {
		isSSR && setInSSRSetupState(isSSR);
		const { props, children } = instance.vnode;
		const isStateful = isStatefulComponent(instance);
		initProps(instance, props, isStateful, isSSR);
		initSlots(instance, children, optimized || isSSR);
		const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
		isSSR && setInSSRSetupState(false);
		return setupResult;
	}
	function setupStatefulComponent(instance, isSSR) {
		const Component = instance.type;
		instance.accessCache = Object.create(null);
		instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
		const { setup } = Component;
		if (setup) {
			pauseTracking();
			const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
			const reset = setCurrentInstance(instance);
			const setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]);
			const isAsyncSetup = isPromise(setupResult);
			resetTracking();
			reset();
			if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) markAsyncBoundary(instance);
			if (isAsyncSetup) {
				setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
				if (isSSR) return setupResult.then((resolvedResult) => {
					setInSSRSetupState(true);
					try {
						handleSetupResult(instance, resolvedResult, isSSR);
					} finally {
						setInSSRSetupState(false);
					}
				}).catch((e) => {
					handleError(e, instance, 0, void 0, true);
					instance.ssrRender = (_, push) => push("<!---->");
				});
				else instance.asyncDep = setupResult;
			} else handleSetupResult(instance, setupResult, isSSR);
		} else finishComponentSetup(instance, isSSR);
	}
	function handleSetupResult(instance, setupResult, isSSR) {
		if (isFunction(setupResult)) {
			if (instance.type.__ssrInlineRender) instance.ssrRender = setupResult;
			else instance.render = setupResult;
		} else if (isObject(setupResult)) instance.setupState = proxyRefs(setupResult);
		finishComponentSetup(instance, isSSR);
	}
	function finishComponentSetup(instance, isSSR, skipOptions) {
		const Component = instance.type;
		if (!instance.render) instance.render = Component.render || NOOP;
		{
			const reset = setCurrentInstance(instance);
			pauseTracking();
			try {
				applyOptions(instance);
			} finally {
				resetTracking();
				reset();
			}
		}
	}
	var rawAttrsKey = Symbol();
	var attrsProxyHandlers = { get(target, key) {
		track(target, "get", "");
		return key === rawAttrsKey ? target : target[key];
	} };
	function createSetupContext(instance) {
		const expose = (exposed) => {
			instance.exposed = exposed || {};
		};
		return {
			attrs: new Proxy(instance.attrs, attrsProxyHandlers),
			slots: instance.slots,
			emit: instance.emit,
			expose
		};
	}
	function getComponentPublicInstance(instance) {
		if (instance.exposed) return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
			get(target, key) {
				if (key in target) return target[key];
				else if (key in publicPropertiesMap) return publicPropertiesMap[key](instance);
			},
			has(target, key) {
				return key in target || key in publicPropertiesMap;
			}
		}));
		else return instance.proxy;
	}
	function getComponentName(Component, includeInferred = true) {
		return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
	}
	function isClassComponent(value) {
		return isFunction(value) && "__vccOpts" in value;
	}
	var computed = (getterOrOptions, debugOptions) => {
		return computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
	};
	function h(type, propsOrChildren, children) {
		try {
			setBlockTracking(-1);
			const l = arguments.length;
			if (l === 2) {
				if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
					if (isVNode(propsOrChildren)) return createVNode(type, null, [propsOrChildren]);
					return createVNode(type, propsOrChildren);
				} else return createVNode(type, null, propsOrChildren);
			} else {
				if (l > 3) children = Array.prototype.slice.call(arguments, 2);
				else if (l === 3 && isVNode(children)) children = [children];
				return createVNode(type, propsOrChildren, children);
			}
		} finally {
			setBlockTracking(1);
		}
	}
	var version = "3.5.46";
	var policy = void 0;
	var tt = typeof window !== "undefined" && window.trustedTypes;
	if (tt) try {
		policy = tt.createPolicy("vue", { createHTML: (val) => val });
	} catch (e) {}
	var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
	var svgNS = "http://www.w3.org/2000/svg";
	var mathmlNS = "http://www.w3.org/1998/Math/MathML";
	var doc = typeof document !== "undefined" ? document : null;
	var templateContainer = doc && doc.createElement("template");
	var nodeOps = {
		insert: (child, parent, anchor) => {
			parent.insertBefore(child, anchor || null);
		},
		remove: (child) => {
			const parent = child.parentNode;
			if (parent) parent.removeChild(child);
		},
		createElement: (tag, namespace, is, props) => {
			const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
			if (tag === "select" && props && props.multiple != null) el.setAttribute("multiple", props.multiple);
			return el;
		},
		createText: (text) => doc.createTextNode(text),
		createComment: (text) => doc.createComment(text),
		setText: (node, text) => {
			node.nodeValue = text;
		},
		setElementText: (el, text) => {
			el.textContent = text;
		},
		parentNode: (node) => node.parentNode,
		nextSibling: (node) => node.nextSibling,
		querySelector: (selector) => doc.querySelector(selector),
		setScopeId(el, id) {
			el.setAttribute(id, "");
		},
		insertStaticContent(content, parent, anchor, namespace, start, end) {
			const before = anchor ? anchor.previousSibling : parent.lastChild;
			if (start && (start === end || start.nextSibling)) while (true) {
				parent.insertBefore(start.cloneNode(true), anchor);
				if (start === end || !(start = start.nextSibling)) break;
			}
			else {
				templateContainer.innerHTML = unsafeToTrustedHTML(namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content);
				const template = templateContainer.content;
				if (namespace === "svg" || namespace === "mathml") {
					const wrapper = template.firstChild;
					while (wrapper.firstChild) template.appendChild(wrapper.firstChild);
					template.removeChild(wrapper);
				}
				parent.insertBefore(template, anchor);
			}
			return [before ? before.nextSibling : parent.firstChild, anchor ? anchor.previousSibling : parent.lastChild];
		}
	};
	var TRANSITION = "transition";
	var ANIMATION = "animation";
	var vtcKey = Symbol("_vtc");
	var DOMTransitionPropsValidators = {
		name: String,
		type: String,
		css: {
			type: Boolean,
			default: true
		},
		duration: [
			String,
			Number,
			Object
		],
		enterFromClass: String,
		enterActiveClass: String,
		enterToClass: String,
		appearFromClass: String,
		appearActiveClass: String,
		appearToClass: String,
		leaveFromClass: String,
		leaveActiveClass: String,
		leaveToClass: String
	};
	var TransitionPropsValidators = extend({}, BaseTransitionPropsValidators, DOMTransitionPropsValidators);
	var decorate$1 = (t) => {
		t.displayName = "Transition";
		t.props = TransitionPropsValidators;
		return t;
	};
	var Transition = decorate$1((props, { slots }) => h(BaseTransition, resolveTransitionProps(props), slots));
	var callHook = (hook, args = []) => {
		if (isArray(hook)) hook.forEach((h2) => h2(...args));
		else if (hook) hook(...args);
	};
	var hasExplicitCallback = (hook) => {
		return hook ? isArray(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
	};
	function resolveTransitionProps(rawProps) {
		const baseProps = {};
		for (const key in rawProps) if (!(key in DOMTransitionPropsValidators)) baseProps[key] = rawProps[key];
		if (rawProps.css === false) return baseProps;
		const { name = "v", type, duration, enterFromClass = `${name}-enter-from`, enterActiveClass = `${name}-enter-active`, enterToClass = `${name}-enter-to`, appearFromClass = enterFromClass, appearActiveClass = enterActiveClass, appearToClass = enterToClass, leaveFromClass = `${name}-leave-from`, leaveActiveClass = `${name}-leave-active`, leaveToClass = `${name}-leave-to` } = rawProps;
		const durations = normalizeDuration(duration);
		const enterDuration = durations && durations[0];
		const leaveDuration = durations && durations[1];
		const { onBeforeEnter, onEnter, onEnterCancelled, onLeave, onLeaveCancelled, onBeforeAppear = onBeforeEnter, onAppear = onEnter, onAppearCancelled = onEnterCancelled } = baseProps;
		const finishEnter = (el, isAppear, done, isCancelled) => {
			el._enterResolve = void 0;
			el._enterCancelled = isCancelled;
			removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
			removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
			done && done();
		};
		const finishLeave = (el, done) => {
			el._leaveResolve = void 0;
			el._isLeaving = false;
			removeTransitionClass(el, leaveFromClass);
			removeTransitionClass(el, leaveToClass);
			removeTransitionClass(el, leaveActiveClass);
			done && done();
		};
		const makeEnterHook = (isAppear) => {
			return (el, done) => {
				const hook = isAppear ? onAppear : onEnter;
				const resolve = () => {
					if (el._enterResolve === resolve) finishEnter(el, isAppear, done);
				};
				el._enterResolve = resolve;
				callHook(hook, [el, resolve]);
				nextFrame(() => {
					removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
					if (el._enterResolve !== resolve) return;
					addTransitionClass(el, isAppear ? appearToClass : enterToClass);
					if (!hasExplicitCallback(hook)) whenTransitionEnds(el, type, enterDuration, resolve);
				});
			};
		};
		return extend(baseProps, {
			onBeforeEnter(el) {
				callHook(onBeforeEnter, [el]);
				addTransitionClass(el, enterFromClass);
				addTransitionClass(el, enterActiveClass);
			},
			onBeforeAppear(el) {
				callHook(onBeforeAppear, [el]);
				addTransitionClass(el, appearFromClass);
				addTransitionClass(el, appearActiveClass);
			},
			onEnter: makeEnterHook(false),
			onAppear: makeEnterHook(true),
			onLeave(el, done) {
				el._isLeaving = true;
				const resolve = () => {
					if (el._leaveResolve === resolve) finishLeave(el, done);
				};
				el._leaveResolve = resolve;
				addTransitionClass(el, leaveFromClass);
				if (!el._enterCancelled) {
					forceReflow(el);
					addTransitionClass(el, leaveActiveClass);
				} else {
					addTransitionClass(el, leaveActiveClass);
					forceReflow(el);
				}
				nextFrame(() => {
					if (el._leaveResolve !== resolve) return;
					removeTransitionClass(el, leaveFromClass);
					addTransitionClass(el, leaveToClass);
					if (!hasExplicitCallback(onLeave)) whenTransitionEnds(el, type, leaveDuration, resolve);
				});
				callHook(onLeave, [el, resolve]);
			},
			onEnterCancelled(el) {
				finishEnter(el, false, void 0, true);
				callHook(onEnterCancelled, [el]);
			},
			onAppearCancelled(el) {
				finishEnter(el, true, void 0, true);
				callHook(onAppearCancelled, [el]);
			},
			onLeaveCancelled(el) {
				finishLeave(el);
				callHook(onLeaveCancelled, [el]);
			}
		});
	}
	function normalizeDuration(duration) {
		if (duration == null) return null;
		else if (isObject(duration)) return [NumberOf(duration.enter), NumberOf(duration.leave)];
		else {
			const n = NumberOf(duration);
			return [n, n];
		}
	}
	function NumberOf(val) {
		return toNumber(val);
	}
	function addTransitionClass(el, cls) {
		cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
		(el[vtcKey] || (el[vtcKey] = new Set())).add(cls);
	}
	function removeTransitionClass(el, cls) {
		cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
		const _vtc = el[vtcKey];
		if (_vtc) {
			_vtc.delete(cls);
			if (!_vtc.size) el[vtcKey] = void 0;
		}
	}
	function nextFrame(cb) {
		requestAnimationFrame(() => {
			requestAnimationFrame(cb);
		});
	}
	var endId = 0;
	function whenTransitionEnds(el, expectedType, explicitTimeout, resolve) {
		const id = el._endId = ++endId;
		const resolveIfNotStale = () => {
			if (id === el._endId) resolve();
		};
		if (explicitTimeout != null) return setTimeout(resolveIfNotStale, explicitTimeout);
		const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
		if (!type) return resolve();
		const endEvent = type + "end";
		let ended = 0;
		const end = () => {
			el.removeEventListener(endEvent, onEnd);
			resolveIfNotStale();
		};
		const onEnd = (e) => {
			if (e.target === el && ++ended >= propCount) end();
		};
		setTimeout(() => {
			if (ended < propCount) end();
		}, timeout + 1);
		el.addEventListener(endEvent, onEnd);
	}
	function getTransitionInfo(el, expectedType) {
		const styles = window.getComputedStyle(el);
		const getStyleProperties = (key) => (styles[key] || "").split(", ");
		const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
		const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
		const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
		const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
		const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
		const animationTimeout = getTimeout(animationDelays, animationDurations);
		let type = null;
		let timeout = 0;
		let propCount = 0;
		if (expectedType === TRANSITION) {
			if (transitionTimeout > 0) {
				type = TRANSITION;
				timeout = transitionTimeout;
				propCount = transitionDurations.length;
			}
		} else if (expectedType === ANIMATION) {
			if (animationTimeout > 0) {
				type = ANIMATION;
				timeout = animationTimeout;
				propCount = animationDurations.length;
			}
		} else {
			timeout = Math.max(transitionTimeout, animationTimeout);
			type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
			propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
		}
		const hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
		return {
			type,
			timeout,
			propCount,
			hasTransform
		};
	}
	function getTimeout(delays, durations) {
		while (delays.length < durations.length) delays = delays.concat(delays);
		return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
	}
	function toMs(s) {
		if (s === "auto") return 0;
		return Number(s.slice(0, -1).replace(",", ".")) * 1e3;
	}
	function forceReflow(el) {
		return (el ? el.ownerDocument : document).body.offsetHeight;
	}
	function patchClass(el, value, isSVG) {
		const transitionClasses = el[vtcKey];
		if (transitionClasses) value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
		if (value == null) el.removeAttribute("class");
		else if (isSVG) el.setAttribute("class", value);
		else el.className = value;
	}
	var vShowOriginalDisplay = Symbol("_vod");
	var vShowHidden = Symbol("_vsh");
	var CSS_VAR_TEXT = Symbol("");
	var displayRE = /(?:^|;)\s*display\s*:/;
	function patchStyle(el, prev, next) {
		const style = el.style;
		const isCssString = isString(next);
		let hasControlledDisplay = false;
		if (next && !isCssString) {
			if (prev) {
				if (!isString(prev)) {
					for (const key in prev) if (next[key] == null) setStyle(style, key, "");
				} else for (const prevStyle of prev.split(";")) {
					const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
					if (next[key] == null) setStyle(style, key, "");
				}
			}
			for (const key in next) {
				if (key === "display") hasControlledDisplay = true;
				const value = next[key];
				if (value != null) {
					if (!shouldPreserveTextareaResizeStyle(el, key, !isString(prev) && prev ? prev[key] : void 0, value)) setStyle(style, key, value);
				} else setStyle(style, key, "");
			}
		} else if (isCssString) {
			if (prev !== next) {
				const cssVarText = style[CSS_VAR_TEXT];
				if (cssVarText) next += ";" + cssVarText;
				style.cssText = next;
				hasControlledDisplay = displayRE.test(next);
			}
		} else if (prev) el.removeAttribute("style");
		if (vShowOriginalDisplay in el) {
			if (!isCssString || prev !== next) el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
			if (el[vShowHidden]) style.display = "none";
		}
	}
	var importantRE = /\s*!important$/;
	function setStyle(style, name, val) {
		if (isArray(val)) val.forEach((v) => setStyle(style, name, v));
		else {
			if (val == null) val = "";
			if (name.startsWith("--")) {
				if (importantRE.test(val)) style.setProperty(name, val.replace(importantRE, ""), "important");
				else style.setProperty(name, val);
			} else {
				const prefixed = autoPrefix(style, name);
				if (importantRE.test(val)) style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
				else style[prefixed] = val;
			}
		}
	}
	var prefixes = [
		"Webkit",
		"Moz",
		"ms"
	];
	var prefixCache = {};
	function autoPrefix(style, rawName) {
		const cached = prefixCache[rawName];
		if (cached) return cached;
		let name = camelize(rawName);
		if (name !== "filter" && name in style) return prefixCache[rawName] = name;
		name = capitalize(name);
		for (let i = 0; i < prefixes.length; i++) {
			const prefixed = prefixes[i] + name;
			if (prefixed in style) return prefixCache[rawName] = prefixed;
		}
		return rawName;
	}
	function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
		return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
	}
	var xlinkNS = "http://www.w3.org/1999/xlink";
	function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
		if (isSVG && key.startsWith("xlink:")) {
			if (value == null) el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
			else el.setAttributeNS(xlinkNS, key, value);
		} else if (value == null || isBoolean && !includeBooleanAttr(value)) el.removeAttribute(key);
		else el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
	}
	function patchDOMProp(el, key, value, parentComponent, attrName) {
		if (key === "innerHTML" || key === "textContent") {
			if (value != null) el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
			return;
		}
		const tag = el.tagName;
		if (key === "value" && tag !== "PROGRESS" && !tag.includes("-")) {
			const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
			const newValue = value == null ? el.type === "checkbox" ? "on" : "" : String(value);
			if (oldValue !== newValue || !("_value" in el)) el.value = newValue;
			if (value == null) el.removeAttribute(key);
			el._value = value;
			return;
		}
		let needRemove = false;
		if (value === "" || value == null) {
			const type = typeof el[key];
			if (type === "boolean") value = includeBooleanAttr(value);
			else if (value == null && type === "string") {
				value = "";
				needRemove = true;
			} else if (type === "number") {
				value = 0;
				needRemove = true;
			}
		}
		try {
			el[key] = value;
		} catch (e) {}
		needRemove && el.removeAttribute(attrName || key);
	}
	function addEventListener(el, event, handler, options) {
		el.addEventListener(event, handler, options);
	}
	function removeEventListener(el, event, handler, options) {
		el.removeEventListener(event, handler, options);
	}
	var veiKey = Symbol("_vei");
	function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
		const invokers = el[veiKey] || (el[veiKey] = {});
		const existingInvoker = invokers[rawName];
		if (nextValue && existingInvoker) existingInvoker.value = nextValue;
		else {
			const [name, options] = parseName(rawName);
			if (nextValue) addEventListener(el, name, invokers[rawName] = createInvoker(nextValue, instance), options);
			else if (existingInvoker) {
				removeEventListener(el, name, existingInvoker, options);
				invokers[rawName] = void 0;
			}
		}
	}
	var optionsModifierRE = /(Once|Passive|Capture)$/;
	var optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
	function parseName(name) {
		let options;
		let m;
		while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
			if (!options) options = {};
			name = name.slice(0, name.length - m[1].length);
			options[m[1].toLowerCase()] = true;
		}
		return [name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2)), options];
	}
	var cachedNow = 0;
	var p = Promise.resolve();
	var getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
	function createInvoker(initialValue, instance) {
		const invoker = (e) => {
			if (!e._vts) e._vts = Date.now();
			else if (e._vts <= invoker.attached) return;
			const value = invoker.value;
			if (isArray(value)) {
				const originalStop = e.stopImmediatePropagation;
				e.stopImmediatePropagation = () => {
					originalStop.call(e);
					e._stopped = true;
				};
				const handlers = value.slice();
				const args = [e];
				for (let i = 0; i < handlers.length; i++) {
					if (e._stopped) break;
					const handler = handlers[i];
					if (handler) callWithAsyncErrorHandling(handler, instance, 5, args);
				}
			} else callWithAsyncErrorHandling(value, instance, 5, [e]);
		};
		invoker.value = initialValue;
		invoker.attached = getNow();
		return invoker;
	}
	var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
	var patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
		const isSVG = namespace === "svg";
		if (key === "class") patchClass(el, nextValue, isSVG);
		else if (key === "style") patchStyle(el, prevValue, nextValue);
		else if (isOn(key)) {
			if (!isModelListener(key)) patchEvent(el, key, prevValue, nextValue, parentComponent);
		} else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
			patchDOMProp(el, key, nextValue);
			if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
		} else if (el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))) patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
		else {
			if (key === "true-value") el._trueValue = nextValue;
			else if (key === "false-value") el._falseValue = nextValue;
			patchAttr(el, key, nextValue, isSVG);
		}
	};
	function shouldSetAsProp(el, key, value, isSVG) {
		if (isSVG) {
			if (key === "innerHTML" || key === "textContent") return true;
			if (key in el && isNativeOn(key) && isFunction(value)) return true;
			return false;
		}
		if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") return false;
		if (key === "sandbox" && el.tagName === "IFRAME") return false;
		if (key === "form") return false;
		if (key === "list" && el.tagName === "INPUT") return false;
		if (key === "type" && el.tagName === "TEXTAREA") return false;
		if (key === "width" || key === "height") {
			const tag = el.tagName;
			if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") return false;
		}
		if (isNativeOn(key) && isString(value)) return false;
		return key in el;
	}
	function shouldSetAsPropForVueCE(el, key) {
		const props = el._def.props;
		if (!props) return false;
		const camelKey = camelize(key);
		return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
	}
	var getModelAssigner = (vnode) => {
		const fn = vnode.props["onUpdate:modelValue"] || false;
		return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
	};
	function onCompositionStart(e) {
		e.target.composing = true;
	}
	function onCompositionEnd(e) {
		const target = e.target;
		if (target.composing) {
			target.composing = false;
			target.dispatchEvent(new Event("input"));
		}
	}
	var assignKey = Symbol("_assign");
	var initialValueKey = Symbol("_initialValue");
	function castValue(value, trim, number) {
		if (trim) value = value.trim();
		if (number) value = looseToNumber(value);
		return value;
	}
	var vModelText = {
		created(el, { modifiers: { lazy, trim, number } }, vnode) {
			if (el.parentNode) {
				if (el.type === "text") el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
				else if (el.type === "textarea") el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
			}
			el[assignKey] = getModelAssigner(vnode);
			const castToNumber = number || vnode.props && vnode.props.type === "number";
			addEventListener(el, lazy ? "change" : "input", (e) => {
				if (e.target.composing) return;
				el[assignKey](castValue(el.value, trim, castToNumber));
			});
			if (trim || castToNumber) addEventListener(el, "change", () => {
				el.value = castValue(el.value, trim, castToNumber);
			});
			if (!lazy) {
				addEventListener(el, "compositionstart", onCompositionStart);
				addEventListener(el, "compositionend", onCompositionEnd);
				addEventListener(el, "change", onCompositionEnd);
			}
		},
		mounted(el, { value, modifiers: { trim, number } }) {
			const newValue = value == null ? "" : value;
			const initialValue = el[initialValueKey];
			delete el[initialValueKey];
			if (initialValue !== void 0 && (el.type === "text" || el.type === "textarea") && el.value !== initialValue) el[assignKey](castValue(el.value, trim, number));
			else el.value = newValue;
		},
		beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			if (el.composing) return;
			const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
			const newValue = value == null ? "" : value;
			if (elValue === newValue) return;
			const rootNode = el.getRootNode();
			if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
				if (lazy && value === oldValue) return;
				if (trim && el.value.trim() === newValue) return;
			}
			el.value = newValue;
		}
	};
	var vModelSelect = {
		deep: true,
		created(el, { value, modifiers: { number } }, vnode) {
			el._modelValue = value;
			addEventListener(el, "change", () => {
				const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
				const multiple = el.multiple;
				const assignedValue = multiple ? isSet(el._modelValue) ? new Set(selectedVal) : selectedVal : selectedVal[0];
				const pending = el._pendingValue = [multiple, multiple ? isArray(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue];
				try {
					el[assignKey](assignedValue);
				} finally {
					nextTick(() => {
						if (el._pendingValue === pending) el._pendingValue = void 0;
					});
				}
			});
			el[assignKey] = getModelAssigner(vnode);
		},
		mounted(el, { value, modifiers: { number } }) {
			setSelected(el, value, number);
		},
		beforeUpdate(el, { value }, vnode) {
			el._modelValue = value;
			el[assignKey] = getModelAssigner(vnode);
		},
		updated(el, { value, modifiers: { number } }) {
			const pending = el._pendingValue;
			el._pendingValue = void 0;
			if (!pending || pending[0] !== el.multiple || !isSameSelectValue(value, pending[1], pending[0])) setSelected(el, value, number);
		}
	};
	function isSameSelectValue(value, assignedValue, multiple) {
		if (!multiple) return looseEqual(value, assignedValue);
		if (isArray(value)) return looseEqual(value, assignedValue);
		if (isSet(value)) {
			if (value.size !== assignedValue.length) return false;
			for (const item of assignedValue) if (!value.has(item)) return false;
			return true;
		}
		return false;
	}
	function setSelected(el, value, number = false) {
		const isMultiple = el.multiple;
		const isArrayValue = isArray(value);
		if (isMultiple && !isArrayValue && !isSet(value)) return;
		for (let i = 0, l = el.options.length; i < l; i++) {
			const option = el.options[i];
			const optionValue = getValue(option);
			if (isMultiple) {
				if (isArrayValue) {
					const optionType = typeof optionValue;
					if (optionType === "string" || optionType === "number") option.selected = value.some((v) => String(v) === String(optionValue));
					else option.selected = looseIndexOf(value, optionValue) > -1;
				} else option.selected = value.has(optionValue) || number && typeof optionValue === "string" && value.has(looseToNumber(optionValue));
			} else if (looseEqual(getValue(option), value)) {
				if (el.selectedIndex !== i) el.selectedIndex = i;
				return;
			}
		}
		if (!isMultiple && el.selectedIndex !== -1) el.selectedIndex = -1;
	}
	function getValue(el) {
		return "_value" in el ? el._value : el.value;
	}
	var systemModifiers = [
		"ctrl",
		"shift",
		"alt",
		"meta"
	];
	var modifierGuards = {
		stop: (e) => e.stopPropagation(),
		prevent: (e) => e.preventDefault(),
		self: (e) => e.target !== e.currentTarget,
		ctrl: (e) => !e.ctrlKey,
		shift: (e) => !e.shiftKey,
		alt: (e) => !e.altKey,
		meta: (e) => !e.metaKey,
		left: (e) => "button" in e && e.button !== 0,
		middle: (e) => "button" in e && e.button !== 1,
		right: (e) => "button" in e && e.button !== 2,
		exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
	};
	var withModifiers = (fn, modifiers) => {
		if (!fn) return fn;
		const cache = fn._withMods || (fn._withMods = {});
		const cacheKey = modifiers.join(".");
		return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
			for (let i = 0; i < modifiers.length; i++) {
				const guard = modifierGuards[modifiers[i]];
				if (guard && guard(event, modifiers)) return;
			}
			return fn(event, ...args);
		}));
	};
	var rendererOptions = extend({ patchProp }, nodeOps);
	var renderer;
	function ensureRenderer() {
		return renderer || (renderer = createRenderer(rendererOptions));
	}
	var createApp = ((...args) => {
		const app = ensureRenderer().createApp(...args);
		const { mount } = app;
		app.mount = (containerOrSelector) => {
			const container = normalizeContainer(containerOrSelector);
			if (!container) return;
			const component = app._component;
			if (!isFunction(component) && !component.render && !component.template) component.template = container.innerHTML;
			if (container.nodeType === 1) container.textContent = "";
			const proxy = mount(container, false, resolveRootNamespace(container));
			if (container instanceof Element) {
				container.removeAttribute("v-cloak");
				container.setAttribute("data-v-app", "");
			}
			return proxy;
		};
		return app;
	});
	function resolveRootNamespace(container) {
		if (container instanceof SVGElement) return "svg";
		if (typeof MathMLElement === "function" && container instanceof MathMLElement) return "mathml";
	}
	function normalizeContainer(container) {
		if (isString(container)) return document.querySelector(container);
		return container;
	}
	var MAX_MEM = 2e3;
	var FLUSH_MS = 100;
	var store = shallowReactive({
		records: [],
		open: false,
		unread: 0,
		filter: "",
		contentSearch: true,
		methodFilter: "",
		statusFilter: "",
		selectedId: null,
		listScrollTop: 0,
		listStick: true,
		version: 0,
		selectedVersion: 0
	});
	var BODY_MEM_LIMIT = 33554432;
	var bodies = new Map();
	var bodyBytes = 0;
	function payloadSize(p) {
		return typeof p === "string" ? p.length : p.byteLength;
	}
	function putBody(id, body) {
		const prev = bodies.get(id);
		if (prev != null) {
			bodyBytes -= payloadSize(prev);
			bodies.delete(id);
		}
		bodies.set(id, body);
		bodyBytes += payloadSize(body);
		while (bodyBytes > BODY_MEM_LIMIT && bodies.size > 1) {
			const first = bodies.keys().next().value;
			bodyBytes -= payloadSize(bodies.get(first));
			bodies.delete(first);
		}
	}
	function getBody(id) {
		const p = bodies.get(id);
		return typeof p === "string" ? p : null;
	}
	function getBodyBytes(id) {
		const p = bodies.get(id);
		return p instanceof Uint8Array && p.byteLength > 0 ? p : null;
	}
	function dropBody(id) {
		const prev = bodies.get(id);
		if (prev == null) return;
		bodyBytes -= payloadSize(prev);
		bodies.delete(id);
	}
	var pending$1 = [];
	var flushTimer;
	var byId = new Map();
	function getRecord(id) {
		return id == null ? null : byId.get(id) ?? null;
	}
	function flush() {
		flushTimer = void 0;
		if (!pending$1.length) return;
		const batch = pending$1.splice(0);
		const all = store.records.concat(batch);
		const overflow = Math.max(0, all.length - MAX_MEM);
		let next = all;
		if (overflow) {
			const evicted = all.slice(0, overflow);
			for (const r of evicted) {
				byId.delete(r.id);
				dropBody(r.id);
			}
			if (evicted.some((r) => r.id === store.selectedId)) store.selectedId = null;
			next = all.slice(overflow);
		}
		store.records = next;
		store.version++;
		if (!store.open) store.unread += batch.length;
	}
	function scheduleFlush() {
		if (flushTimer !== void 0) return;
		flushTimer = setTimeout(flush, FLUSH_MS);
	}
	function addRecord(record) {
		const raw = markRaw(record);
		byId.set(raw.id, raw);
		pending$1.push(raw);
		scheduleFlush();
	}
	function updateRecord(id, patch) {
		const r = byId.get(id);
		if (!r) return;
		const { body, ...rest } = patch;
		if (Object.keys(rest).length) Object.assign(r, rest);
		if (body !== void 0) putBody(id, body);
		store.version++;
		if (id === store.selectedId) store.selectedVersion++;
	}
	function selectRecord(id) {
		store.selectedId = id;
	}
	function clearAll() {
		pending$1.length = 0;
		byId.clear();
		store.records = [];
		store.selectedId = null;
		store.unread = 0;
		store.version++;
		store.listScrollTop = 0;
		store.listStick = true;
		bodies.clear();
		bodyBytes = 0;
	}
	var THEME_MODES = [
		"dark",
		"light",
		"auto"
	];
	var THEME_ACCENTS = [
		"blue",
		"violet",
		"teal",
		"orange"
	];
	var KEY$1 = "sniffer-panel:settings";
	var DEFAULTS = {
		capture: true,
		persist: false,
		showSecrets: false,
		mode: "dark",
		accent: "blue",
		panelWidth: 840
	};
	function pick(list, v, fallback) {
		return list.includes(v) ? v : fallback;
	}
	function load() {
		try {
			const raw = localStorage.getItem(KEY$1);
			if (!raw) return { ...DEFAULTS };
			const saved = JSON.parse(raw);
			const width = Number(saved.panelWidth);
			return {
				...DEFAULTS,
				...saved,
				mode: pick(THEME_MODES, saved.mode, DEFAULTS.mode),
				accent: pick(THEME_ACCENTS, saved.accent, DEFAULTS.accent),
				panelWidth: Number.isFinite(width) && width > 0 ? Math.round(width) : DEFAULTS.panelWidth
			};
		} catch {
			logger.warn("settings", "load-failed");
			return { ...DEFAULTS };
		}
	}
	var settings = reactive(load());
	watch(settings, () => {
		try {
			localStorage.setItem(KEY$1, JSON.stringify(settings));
		} catch {}
	}, { deep: true });
	var LIGHT_QUERY = "(prefers-color-scheme: light)";
	var systemLight = ref(typeof matchMedia === "function" ? matchMedia(LIGHT_QUERY).matches : false);
	if (typeof matchMedia === "function") matchMedia(LIGHT_QUERY).addEventListener("change", (e) => systemLight.value = e.matches);
	var resolvedMode = computed(() => settings.mode === "auto" ? systemLight.value ? "light" : "dark" : settings.mode);
	var themeAttrs = computed(() => ({
		"data-sp-mode": resolvedMode.value,
		"data-sp-accent": settings.accent
	}));
	var DB_NAME = "sniffer-panel";
	var VERSION = 2;
	var STORE = "records";
	var MAX_RECORDS = 1e3;
	var TTL_MS = 6048e5;
	var SnifferDB = class {
		p = null;
		open() {
			if (!this.p) this.p = new Promise((resolve) => {
				try {
					const req = indexedDB.open(DB_NAME, VERSION);
					req.onupgradeneeded = (ev) => {
						const idb = req.result;
						const tx = req.transaction;
						const oldVersion = ev.oldVersion;
						let store;
						if (!idb.objectStoreNames.contains(STORE)) store = idb.createObjectStore(STORE, { keyPath: "id" });
						else {
							store = tx.objectStore(STORE);
							if (oldVersion < 2) store.clear();
						}
						if (!store.indexNames.contains("ts")) store.createIndex("ts", "ts");
					};
					req.onsuccess = () => resolve(req.result);
					req.onerror = () => resolve(null);
					req.onblocked = () => resolve(null);
				} catch {
					resolve(null);
				}
			});
			return this.p;
		}
		async tx(mode, fn) {
			const idb = await this.open();
			if (!idb) return null;
			return new Promise((resolve) => {
				try {
					const req = fn(idb.transaction(STORE, mode).objectStore(STORE));
					req.onsuccess = () => resolve(req.result);
					req.onerror = () => resolve(null);
				} catch {
					resolve(null);
				}
			});
		}
		put(record) {
			this.tx("readwrite", (s) => s.put(record));
		}
		get(id) {
			return this.tx("readonly", (s) => s.get(id));
		}
		clear() {
			return this.tx("readwrite", (s) => s.clear());
		}
		all() {
			return this.tx("readonly", (s) => s.getAll());
		}
		purge(now) {
			return new Promise((resolve) => {
				(async () => {
					const idb = await this.open();
					if (!idb) return resolve();
					try {
						const t = idb.transaction(STORE, "readwrite");
						const store = t.objectStore(STORE);
						const idx = store.index("ts");
						const expired = idx.openCursor(IDBKeyRange.upperBound(now - TTL_MS));
						expired.onsuccess = () => {
							const c = expired.result;
							if (!c) {
								const cnt = store.count();
								cnt.onsuccess = () => {
									const over = Math.max(0, cnt.result - MAX_RECORDS);
									let n = 0;
									const oldest = idx.openCursor();
									oldest.onsuccess = () => {
										const cc = oldest.result;
										if (!cc || n >= over) return;
										store.delete(cc.primaryKey);
										n++;
										cc.continue();
									};
								};
								return;
							}
							store.delete(c.primaryKey);
							c.continue();
						};
						t.oncomplete = () => resolve();
						t.onerror = () => resolve();
						t.onabort = () => resolve();
					} catch {
						resolve();
					}
				})();
			});
		}
	};
	var db = new SnifferDB();
	var SENSITIVE_HEADERS = new Set([
		"authorization",
		"proxy-authorization",
		"cookie",
		"set-cookie",
		"x-api-key",
		"api-key",
		"apikey",
		"x-apikey",
		"x-auth-token",
		"x-access-token",
		"access-token",
		"auth-token",
		"refresh-token",
		"id-token",
		"x-csrf-token",
		"csrf-token",
		"x-xsrf-token",
		"xsrf-token",
		"session-token",
		"x-session-token",
		"x-amz-security-token",
		"x-goog-api-key"
	]);
	var MASK = "••••••••";
	function isSensitiveHeader(name) {
		const n = name.toLowerCase().trim();
		return SENSITIVE_HEADERS.has(n) || /(token|secret|authorization)/.test(n);
	}
	function maskHeaders(headers) {
		return headers.map((h) => isSensitiveHeader(h.name) ? {
			...h,
			value: MASK
		} : h);
	}
	function maskRecordHeaders(record) {
		return {
			...record,
			reqHeaders: maskHeaders(record.reqHeaders),
			resHeaders: maskHeaders(record.resHeaders)
		};
	}
	var seq$1 = 0;
	var TAB_ID = Math.random().toString(36).slice(2, 10);
	function nextRecordId() {
		return `${TAB_ID}-${++seq$1}`;
	}
	var MAX_INLINE_BODY$1 = 5242880;
	var MAX_PENDING = 100;
	var pendingByCallback = new Map();
	var wrappedCallbacks = new Set();
	var processedScripts = new WeakSet();
	function resolveCallback(src) {
		try {
			const u = new URL(src, document.baseURI);
			const name = u.searchParams.get("callback") || u.searchParams.get("cb") || u.searchParams.get("jsonp");
			if (!name || !/^[A-Za-z_$][\w$]*$/.test(name)) return null;
			return {
				name,
				url: u.href
			};
		} catch {
			return null;
		}
	}
	function toBody(data) {
		if (typeof data === "string") return data;
		if (data === void 0) return "";
		try {
			return JSON.stringify(data) ?? String(data);
		} catch {
			return String(data);
		}
	}
	function emit(p, data) {
		if (!settings.capture) return;
		const text = toBody(data);
		const record = {
			id: nextRecordId(),
			ts: Date.now(),
			source: "jsonp",
			method: "GET",
			url: p.url,
			status: 200,
			statusText: "OK",
			duration: Math.round(performance.now() - p.start),
			contentType: "application/javascript; jsonp",
			reqHeaders: [],
			resHeaders: [],
			reqBody: "",
			body: "",
			size: text.length,
			oversized: text.length > MAX_INLINE_BODY$1,
			streamed: false
		};
		putBody(record.id, text);
		if (settings.persist) db.put({
			...maskRecordHeaders(record),
			body: text
		});
		addRecord(record);
		logger.debug("capture", "jsonp", {
			url: p.url,
			size: text.length
		});
	}
	function installCallback(name, p) {
		const queue = pendingByCallback.get(name) ?? [];
		queue.push(p);
		if (queue.length > MAX_PENDING) queue.shift();
		pendingByCallback.set(name, queue);
		if (wrappedCallbacks.has(name)) return;
		wrappedCallbacks.add(name);
		const target = window;
		let impl = typeof target[name] === "function" ? target[name] : void 0;
		const wrapper = function(...args) {
			try {
				const cur = pendingByCallback.get(name)?.shift();
				if (cur) emit(cur, args[0]);
			} catch (e) {
				logger.error("capture", "jsonp-callback-failed", { name }, e);
			}
			return impl?.apply(this, args);
		};
		try {
			Object.defineProperty(target, name, {
				configurable: true,
				enumerable: true,
				get: () => wrapper,
				set: (fn) => {
					impl = typeof fn === "function" ? fn : void 0;
				}
			});
		} catch {
			try {
				target[name] = wrapper;
				logger.debug("capture", "jsonp-fallback-assign", { name });
			} catch {
				logger.debug("capture", "jsonp-skip-locked", { name });
			}
		}
	}
	function handleScript(el, start) {
		if (processedScripts.has(el)) return;
		const src = el.src;
		if (!src) return;
		const info = resolveCallback(src);
		if (!info) return;
		processedScripts.add(el);
		installCallback(info.name, {
			url: info.url,
			start: start ?? performance.now()
		});
	}
	function scanNode(node) {
		if (node instanceof HTMLScriptElement) {
			handleScript(node);
			return;
		}
		if (!(node instanceof Element) || !node.firstElementChild) return;
		for (const s of Array.from(node.querySelectorAll("script"))) if (s instanceof HTMLScriptElement) handleScript(s);
	}
	function hookInsertion() {
		const origAppend = Node.prototype.appendChild;
		Node.prototype.appendChild = function(node) {
			const result = origAppend.call(this, node);
			try {
				scanNode(node);
			} catch {}
			return result;
		};
		const origInsert = Node.prototype.insertBefore;
		Node.prototype.insertBefore = function(node, child) {
			const result = origInsert.call(this, node, child);
			try {
				scanNode(node);
			} catch {}
			return result;
		};
		const desc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, "src");
		if (desc?.set && desc.configurable) Object.defineProperty(HTMLScriptElement.prototype, "src", {
			...desc,
			set(value) {
				desc.set.call(this, value);
				try {
					handleScript(this);
				} catch {}
			}
		});
	}
	function observeInsertions() {
		const start = () => {
			const root = document.documentElement;
			if (!root) {
				document.addEventListener("readystatechange", start, { once: true });
				return;
			}
			new MutationObserver((records) => {
				for (const r of records) for (const n of Array.from(r.addedNodes)) try {
					scanNode(n);
				} catch {}
			}).observe(root, {
				childList: true,
				subtree: true
			});
		};
		start();
	}
	function startJsonpCapture() {
		try {
			hookInsertion();
			observeInsertions();
			logger.debug("capture", "jsonp-hook-start");
		} catch (e) {
			logger.error("capture", "jsonp-hook-failed", void 0, e);
		}
	}
	var strictDecoder = new TextDecoder("utf-8", { fatal: true });
	function decodeUtf8Strict(bytes) {
		try {
			return strictDecoder.decode(bytes);
		} catch {
			return null;
		}
	}
	function isReadableText(s) {
		if (!s) return false;
		let ctrl = 0;
		for (let i = 0; i < s.length; i++) {
			const c = s.charCodeAt(i);
			if (c === 9 || c === 10 || c === 13) continue;
			if (c < 32 || c === 127) {
				ctrl++;
				if (ctrl > 24 && ctrl / (i + 1) > .05) return false;
			}
		}
		return ctrl / s.length <= .05;
	}
	function countReplacementChars(text) {
		let n = 0;
		for (let i = text.indexOf("�"); i !== -1; i = text.indexOf("�", i + 1)) n++;
		return n;
	}
	function looksBinaryText(text) {
		if (!text) return false;
		if (text.includes("\0")) return true;
		const bad = countReplacementChars(text);
		return bad >= 2 && bad / text.length > .001;
	}
	var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
	function bytesToBase64(bytes) {
		const chunk = 32766;
		let out = "";
		for (let i = 0; i < bytes.length; i += chunk) {
			const part = bytes.subarray(i, Math.min(i + chunk, bytes.length));
			let j = 0;
			let pad = part.length % 3;
			const end = part.length - pad;
			for (; j < end; j += 3) {
				const n = part[j] << 16 | part[j + 1] << 8 | part[j + 2];
				out += B64[n >>> 18 & 63] + B64[n >>> 12 & 63] + B64[n >>> 6 & 63] + B64[n & 63];
			}
			if (pad === 1) {
				const n = part[j] << 16;
				out += B64[n >>> 18 & 63] + B64[n >>> 12 & 63] + "==";
			} else if (pad === 2) {
				const n = part[j] << 16 | part[j + 1] << 8;
				out += B64[n >>> 18 & 63] + B64[n >>> 12 & 63] + B64[n >>> 6 & 63] + "=";
			}
		}
		return out;
	}
	var B64_REV = (() => {
		const t = new Uint8Array(128);
		for (let i = 0; i < 64; i++) t[B64.charCodeAt(i)] = i;
		return t;
	})();
	function base64ToBytes(b64) {
		const clean = b64.replace(/[\s=]/g, "");
		const len = clean.length;
		if (len % 4 === 1) return null;
		const out = new Uint8Array(Math.floor(len * 3 / 4));
		let o = 0;
		for (let i = 0; i < len; i += 4) {
			const a = B64_REV[clean.charCodeAt(i)] ?? 0;
			const b = B64_REV[clean.charCodeAt(i + 1)] ?? 0;
			const c = B64_REV[clean.charCodeAt(i + 2)] ?? 0;
			const d = B64_REV[clean.charCodeAt(i + 3)] ?? 0;
			const n = a << 18 | b << 12 | c << 6 | d;
			out[o++] = n >>> 16 & 255;
			if (o < out.length) out[o++] = n >>> 8 & 255;
			if (o < out.length) out[o++] = n & 255;
		}
		return out;
	}
	function toHexPreview(bytes, maxBytes = 48) {
		const n = Math.min(bytes.length, maxBytes);
		let out = "";
		for (let i = 0; i < n; i++) out += (i ? " " : "") + bytes[i].toString(16).padStart(2, "0");
		if (bytes.length > n) out += ` …(+${bytes.length - n})`;
		return out;
	}
	function printableAscii(byte) {
		return byte >= 32 && byte <= 126 ? String.fromCharCode(byte) : ".";
	}
	var ByteReader = class {
		buf;
		pos;
		end;
		constructor(buf, pos = 0, end = buf.length) {
			this.buf = buf;
			this.pos = pos;
			this.end = Math.min(end, buf.length);
		}
		get done() {
			return this.pos >= this.end;
		}
		get length() {
			return this.end - this.pos;
		}
		readVarintNumber() {
			let result = 0;
			let shift = 0;
			for (let i = 0; i < 10; i++) {
				if (this.pos >= this.end) throw new RangeError("varint 越界");
				const b = this.buf[this.pos++];
				result += (b & 127) * 2 ** shift;
				if ((b & 128) === 0) return result;
				shift += 7;
			}
			throw new RangeError("varint 超过 10 字节");
		}
		readVarintBig() {
			let result = 0n;
			let shift = 0n;
			for (let i = 0; i < 10; i++) {
				if (this.pos >= this.end) throw new RangeError("varint 越界");
				const b = this.buf[this.pos++];
				result |= BigInt(b & 127) << shift;
				if ((b & 128) === 0) return result;
				shift += 7n;
			}
			throw new RangeError("varint 超过 10 字节");
		}
		readBytes(n) {
			if (n < 0 || this.pos + n > this.end) throw new RangeError(`长度定界字段越界:需要 ${n} 字节`);
			const v = this.buf.subarray(this.pos, this.pos + n);
			this.pos += n;
			return v;
		}
		skip(n) {
			if (n < 0 || this.pos + n > this.end) throw new RangeError("跳过字段越界");
			this.pos += n;
		}
	};
	var BINARY_CONTENT_TYPE = /^application\/(?:x-)?(?:protobuf|grpc\S*|octet-stream|wasm|pdf|zip|gzip|zstd|msgpack|cbor|flatbuffers?)|^application\/vnd\.(?:mapbox-vector-tile|google\.protobuf\S*)|^(?:image|audio|video|font)\//i;
	function toBytes(buf) {
		if (!buf) return null;
		try {
			return new Uint8Array(buf.slice(0));
		} catch {
			return null;
		}
	}
	function extractPayload(type, resp, contentType) {
		const TEXT_ONLY = {
			text: "",
			bytes: null,
			binary: false,
			blob: null
		};
		try {
			if (type === "fetch") {
				const bytes = toBytes(resp.arrayBuffer);
				if (BINARY_CONTENT_TYPE.test(contentType) || resp.text != null && looksBinaryText(resp.text)) {
					if (bytes) return {
						text: "",
						bytes,
						binary: true,
						blob: null
					};
					if (resp.blob) return {
						text: "",
						bytes: null,
						binary: true,
						blob: resp.blob
					};
					return {
						text: "",
						bytes: null,
						binary: true,
						blob: null
					};
				}
				if (resp.text != null) return {
					...TEXT_ONLY,
					text: resp.text
				};
				if (resp.json != null) return {
					...TEXT_ONLY,
					text: JSON.stringify(resp.json)
				};
				if (resp.blob) return {
					text: "",
					bytes: null,
					binary: true,
					blob: resp.blob
				};
				if (resp.formData) return {
					...TEXT_ONLY,
					text: "(FormData,未展示)"
				};
				return TEXT_ONLY;
			}
			if (typeof resp.responseText === "string") return {
				...TEXT_ONLY,
				text: resp.responseText
			};
			const r = resp.response;
			if (typeof r === "string") return {
				...TEXT_ONLY,
				text: r
			};
			if (r instanceof ArrayBuffer) return {
				text: "",
				bytes: toBytes(r),
				binary: true,
				blob: null
			};
			if (r instanceof Blob) return {
				text: "",
				bytes: null,
				binary: true,
				blob: r
			};
			if (r && typeof r === "object") return {
				...TEXT_ONLY,
				text: JSON.stringify(r)
			};
		} catch {}
		return TEXT_ONLY;
	}
	var MAX_INLINE_BODY = 5242880;
	var MAX_STREAM_BODY = 1048576;
	var MAX_PERSIST_BINARY = 8388608;
	function headersToPairs(h) {
		const out = [];
		try {
			h?.forEach((value, name) => out.push({
				name,
				value
			}));
		} catch {}
		return out;
	}
	function startCapture() {
		const interceptor = AjaxInterceptor.getInstance();
		logger.debug("capture", "hook-start");
		interceptor.hook((request) => {
			if (!settings.capture) return request;
			const startedAt = performance.now();
			let myId = "";
			let streamBuf = "";
			let lastStreamFlush = 0;
			let streamDecoder = null;
			let streamFlushTimer;
			const flushStream = () => {
				clearTimeout(streamFlushTimer);
				streamFlushTimer = void 0;
				if (myId) updateRecord(myId, {
					body: streamBuf,
					size: streamBuf.length,
					streamed: true
				});
			};
			request.response = (resp) => {
				try {
					const id = nextRecordId();
					myId = id;
					const contentType = resp.headers?.get("content-type") ?? "";
					const streamed = resp.text === void 0 && resp.json === void 0 && resp.response === void 0 && resp.responseText === void 0;
					const payload = extractPayload(request.type, resp, contentType);
					const bodySize = payload.binary ? payload.bytes?.byteLength ?? payload.blob?.size ?? 0 : payload.text.length;
					const record = {
						id,
						ts: Date.now(),
						source: request.type,
						method: (request.method || "GET").toUpperCase(),
						url: resp.finalUrl || request.url,
						status: resp.status ?? 0,
						statusText: resp.statusText || "",
						duration: Math.round(performance.now() - startedAt),
						contentType,
						reqHeaders: headersToPairs(request.headers),
						resHeaders: headersToPairs(resp.headers),
						reqBody: typeof request.data === "string" ? request.data : request.data instanceof FormData ? "(FormData)" : request.data ? String(request.data) : "",
						body: "",
						size: bodySize,
						oversized: bodySize > MAX_INLINE_BODY,
						streamed,
						binary: payload.binary
					};
					if (!streamed) {
						if (payload.binary) {
							if (payload.bytes && payload.bytes.byteLength > 0) {
								putBody(id, payload.bytes);
								if (settings.persist && payload.bytes.byteLength <= MAX_PERSIST_BINARY) db.put({
									...maskRecordHeaders(record),
									body: "",
									bodyB64: bytesToBase64(payload.bytes)
								});
							} else if (payload.blob) payload.blob.arrayBuffer().then((buf) => {
								const bytes = new Uint8Array(buf);
								putBody(id, bytes);
								updateRecord(id, { size: bytes.byteLength });
								if (settings.persist && bytes.byteLength <= MAX_PERSIST_BINARY) db.put({
									...maskRecordHeaders(record),
									body: "",
									bodyB64: bytesToBase64(bytes)
								});
							}).catch(() => {});
						} else {
							putBody(id, payload.text);
							if (settings.persist) db.put({
								...maskRecordHeaders(record),
								body: payload.text
							});
						}
					} else if (!streamDecoder) streamDecoder = new TextDecoder();
					addRecord(record);
					logger.debug("capture", "response", {
						method: record.method,
						url: record.url,
						status: record.status,
						ms: record.duration,
						size: record.size
					});
				} catch (e) {
					logger.error("capture", "response-failed", {
						method: request.method,
						url: request.url
					}, e);
				}
			};
			request.onStreamChunk = (chunk) => {
				const text = chunk.raw ? (streamDecoder ??= new TextDecoder()).decode(chunk.raw, { stream: true }) : chunk.text ?? "";
				if (myId && streamBuf.length < MAX_STREAM_BODY) {
					streamBuf += text;
					if (streamBuf.length > MAX_STREAM_BODY) streamBuf = streamBuf.slice(0, MAX_STREAM_BODY);
					const now = performance.now();
					if (now - lastStreamFlush > 500 || streamBuf.length >= MAX_STREAM_BODY) {
						lastStreamFlush = now;
						flushStream();
					} else {
						clearTimeout(streamFlushTimer);
						streamFlushTimer = setTimeout(flushStream, 300);
					}
				}
				return text;
			};
			return request;
		});
		interceptor.inject();
		startJsonpCapture();
		logger.debug("capture", "hook-injected");
	}
	function fmtBytes(n) {
		if (n < 1024) return `${n} B`;
		if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
		return `${(n / 1024 / 1024).toFixed(2)} MB`;
	}
	function fmtDuration(ms) {
		if (ms < 1e3) return `${ms}ms`;
		return `${(ms / 1e3).toFixed(2)}s`;
	}
	function relTime(ts) {
		const diff = Date.now() - ts;
		if (diff < 6e4) return "刚刚";
		if (diff < 36e5) return `${Math.floor(diff / 6e4)} 分钟前`;
		if (diff < 864e5) return `${Math.floor(diff / 36e5)} 小时前`;
		return new Date(ts).toLocaleTimeString();
	}
	function methodClass(m) {
		switch (m) {
			case "GET": return "bg-sp-ok/15 text-sp-ok";
			case "POST": return "bg-sp-info/15 text-sp-info";
			case "PUT":
			case "PATCH": return "bg-sp-warn/15 text-sp-warn";
			case "DELETE": return "bg-sp-err/15 text-sp-err";
			default: return "bg-sp-ghost/15 text-sp-muted";
		}
	}
	function statusClass(s) {
		if (s >= 200 && s < 300) return "bg-sp-ok/15 text-sp-ok";
		if (s >= 300 && s < 400) return "bg-sp-info/15 text-sp-info";
		if (s >= 400 && s < 500) return "bg-sp-warn/15 text-sp-warn";
		if (s >= 500) return "bg-sp-err/15 text-sp-err";
		return "bg-sp-ghost/15 text-sp-muted";
	}
	function shortUrl(u) {
		try {
			const p = new URL(u);
			return p.pathname + p.search;
		} catch {
			return u;
		}
	}
	function safeFileName(name, fallback = "download") {
		return name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").trim().slice(0, 120) || fallback;
	}
	function downloadText(name, text, mime = "application/json") {
		triggerDownload(name, new Blob([text], { type: `${mime};charset=utf-8` }));
	}
	function downloadBytes(name, bytes, mime = "application/octet-stream") {
		triggerDownload(name, new Blob([bytes], { type: mime }));
	}
	function triggerDownload(name, blob) {
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = name;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 3e3);
	}
	var activeView = null;
	function setActiveView(view) {
		activeView = view;
	}
	async function copyText(text) {
		const view = activeView ?? window;
		try {
			await view.navigator.clipboard.writeText(text);
			return true;
		} catch {
			try {
				const ta = view.document.createElement("textarea");
				ta.value = text;
				ta.style.cssText = "position:fixed;opacity:0;";
				view.document.body.appendChild(ta);
				ta.select();
				const ok = view.document.execCommand("copy");
				ta.remove();
				return ok;
			} catch {
				return false;
			}
		}
	}
	var MAX_HITS = 1e3;
	var ScanAbortedError = class extends Error {
		constructor() {
			super("scan aborted");
			this.name = "AbortError";
		}
	};
	function isWordChar(c) {
		return c >= "a" && c <= "z" || c >= "A" && c <= "Z" || c >= "0" && c <= "9" || c === "_" || c === "$";
	}
	function isWordBoundary(hay, i, len) {
		const before = i > 0 ? hay[i - 1] : "";
		const after = i + len < hay.length ? hay[i + len] : "";
		return !isWordChar(before) && !isWordChar(after);
	}
	function scanWindow(hay, needle, re, from, to, word, maxHits, accept, offsets, lens) {
		if (re) {
			re.lastIndex = from;
			let m;
			while ((m = re.exec(hay)) !== null) {
				if (m.index >= to) break;
				const len = m[0].length;
				if (!word || isWordBoundary(hay, m.index, len)) {
					if (!accept || accept(m.index, len)) {
						offsets.push(m.index);
						lens.push(len);
						if (offsets.length >= maxHits) break;
					}
				}
				if (len === 0) re.lastIndex++;
			}
			return to;
		}
		let i = hay.indexOf(needle, from);
		while (i !== -1 && i < to) {
			const len = needle.length;
			if (!word || isWordBoundary(hay, i, len)) {
				if (!accept || accept(i, len)) {
					offsets.push(i);
					lens.push(len);
					if (offsets.length >= maxHits) break;
				}
			}
			i = hay.indexOf(needle, i + len);
		}
		return i > to ? i : to;
	}
	function yieldToMain() {
		const sched = globalThis.scheduler;
		if (sched?.yield) return sched.yield();
		return new Promise((r) => setTimeout(r, 0));
	}
	async function scanText(text, query, o = {}) {
		const offsets = [];
		const lens = [];
		if (!text || !query) return {
			offsets,
			lens
		};
		let re = null;
		if (o.regex) try {
			re = new RegExp(query, o.ignoreCase ? "gi" : "g");
		} catch (e) {
			throw new Error(`正则无效:${e instanceof Error ? e.message : String(e)}`);
		}
		const lower = !!o.ignoreCase && !o.regex;
		const hay = lower ? text.toLowerCase() : text;
		const needle = lower ? query.toLowerCase() : query;
		const maxHits = o.maxHits ?? 1e3;
		const chunk = o.chunk ?? 1e6;
		let pos = 0;
		while (pos < text.length) {
			if (o.signal?.aborted) throw new ScanAbortedError();
			const to = Math.min(pos + chunk, text.length);
			pos = scanWindow(hay, needle, re, pos, to, !!o.word, maxHits, o.accept, offsets, lens);
			o.onProgress?.(Math.min(pos, text.length), text.length);
			if (offsets.length >= maxHits) break;
			await yieldToMain();
		}
		return {
			offsets,
			lens
		};
	}
	function charWidth(c) {
		return c >= 4352 && (c <= 4447 || c === 9001 || c === 9002 || c >= 11904 && c <= 42191 && c !== 12351 || c >= 44032 && c <= 55203 || c >= 63744 && c <= 64255 || c >= 65072 && c <= 65135 || c >= 65280 && c <= 65376 || c >= 65504 && c <= 65510 || c >= 127744 && c <= 129791 || c >= 131072 && c <= 262141) ? 2 : 1;
	}
	function buildVisualLines(text, wrap) {
		const w = Math.max(1, Math.floor(wrap));
		if (!text.length) return Uint32Array.of(0, 0);
		const starts = [0];
		let lineStart = 0;
		for (;;) {
			const nl = text.indexOf("\n", lineStart);
			const lineEnd = nl === -1 ? text.length : nl + 1;
			let width = 0;
			for (let i = lineStart; i < lineEnd; i++) {
				const cw = charWidth(text.charCodeAt(i));
				if (width > 0 && width + cw > w) {
					starts.push(i);
					width = 0;
				}
				width += cw;
			}
			if (nl === -1) break;
			lineStart = lineEnd;
		}
		starts.push(text.length);
		return Uint32Array.from(starts);
	}
	function lowerBound(arr, x) {
		let lo = 0;
		let hi = arr.length;
		while (lo < hi) {
			const mid = lo + hi >>> 1;
			if (arr[mid] < x) lo = mid + 1;
			else hi = mid;
		}
		return lo;
	}
	function floorIndex(arr, x) {
		const i = lowerBound(arr, x);
		return arr[i] === x ? i : i - 1;
	}
	var MAX_HITS_PER_RECORD = 1e3;
	var MAX_SCAN_CHARS = 67108864;
	var DEBOUNCE_MS = 250;
	var YIELD_EVERY = 8;
	function countHits(text, needle, limit) {
		if (!text || limit <= 0) return 0;
		const hay = text.toLowerCase();
		let n = 0;
		let i = hay.indexOf(needle);
		while (i !== -1) {
			if (++n >= limit) break;
			i = hay.indexOf(needle, i + needle.length);
		}
		return n;
	}
	function headerText(r) {
		let out = "";
		for (const h of r.reqHeaders) out += `${h.name}: ${h.value}\n`;
		for (const h of r.resHeaders) out += `${h.name}: ${h.value}\n`;
		return out;
	}
	function useGlobalSearch() {
		const state = reactive({
			scanning: false,
			scanned: 0,
			total: 0,
			matched: 0,
			totalHits: 0,
			truncated: false,
			elapsedMs: 0
		});
		const hits = shallowRef(new Map());
		const active = computed(() => store.contentSearch && !!store.filter.trim());
		let gen = 0;
		let timer;
		let dirty = false;
		function reset() {
			state.scanning = false;
			state.scanned = 0;
			state.total = 0;
			state.matched = 0;
			state.totalHits = 0;
			state.truncated = false;
			state.elapsedMs = 0;
			hits.value = new Map();
		}
		function schedule() {
			clearTimeout(timer);
			timer = setTimeout(() => void scan(), DEBOUNCE_MS);
		}
		async function scan() {
			const myGen = ++gen;
			clearTimeout(timer);
			const q = store.filter.trim().toLowerCase();
			if (!q || !store.contentSearch) {
				reset();
				return;
			}
			const records = store.records.slice();
			state.scanning = true;
			state.scanned = 0;
			state.total = records.length;
			state.matched = 0;
			state.totalHits = 0;
			state.truncated = false;
			state.elapsedMs = 0;
			hits.value = new Map();
			const t0 = performance.now();
			const next = new Map();
			let scannedChars = 0;
			let budgetExhausted = false;
			for (let i = 0; i < records.length; i++) {
				if (myGen !== gen) return;
				const r = records[i];
				let count = 0;
				const add = (text) => {
					if (count >= MAX_HITS_PER_RECORD) return;
					count += countHits(text, q, MAX_HITS_PER_RECORD - count);
				};
				add(r.url);
				add(r.method);
				add(String(r.status));
				add(headerText(r));
				const addBody = (text) => {
					if (!text || budgetExhausted || count >= MAX_HITS_PER_RECORD) return;
					if (scannedChars + text.length > MAX_SCAN_CHARS) {
						budgetExhausted = true;
						state.truncated = true;
						return;
					}
					scannedChars += text.length;
					add(text);
				};
				addBody(r.reqBody);
				let body = getBody(r.id) ?? r.body;
				if (!body && !budgetExhausted && settings.persist) {
					const full = await db.get(r.id);
					if (myGen !== gen) return;
					body = full?.body ?? "";
				}
				addBody(body);
				if (count) {
					next.set(r.id, Math.min(count, MAX_HITS_PER_RECORD));
					state.totalHits += Math.min(count, MAX_HITS_PER_RECORD);
				}
				state.scanned = i + 1;
				if ((i + 1) % YIELD_EVERY === 0) await yieldToMain();
			}
			if (myGen !== gen) return;
			hits.value = next;
			state.matched = next.size;
			state.scanning = false;
			state.elapsedMs = Math.round(performance.now() - t0);
			if (dirty) {
				dirty = false;
				schedule();
			}
		}
		watch(() => [store.contentSearch, store.filter], () => {
			dirty = false;
			if (!active.value) {
				++gen;
				clearTimeout(timer);
				reset();
				return;
			}
			schedule();
		});
		watch(() => store.records.length, () => {
			if (!active.value) return;
			if (state.scanning) dirty = true;
			else schedule();
		});
		onBeforeUnmount(() => {
			++gen;
			clearTimeout(timer);
		});
		return {
			state,
			hits
		};
	}
	var logo_64_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAASPElEQVR42q2beXAcV53HP++97p5LGsmynMOW4tjO+srauTeGEIdiCSaYI14cwrLsYgKhKMiGLAS8xcJWYKGSFMuRcNfmAkIuDHYSHI4Y1g44UJsEh7WTOGtLsS3ZsolPaTRX93tv/5hDo9H0TI+gq1SSZl53v9/v/X7f3y1ofAlAAhpg0aJFZxcKZpUxeqW1dgnYXrCetcIKUVkOpb8nLmsBLCCw1iKqC2z1HrDldRP3W1v7rNqH2prPJj1DAEUQR5WSL0kpn3Jd+YuXX355X3mBAkzNA2j09Moly4uZP3/RxcYEN2ltVgtBty3vtPK7+pA6yoUQU9a0umoZVPt37bPq10z+XiAECCErTD2plNwspfO1wcGXn62njRrOTCF+xYoVCdeNfVnr4C5gubU2bowxgKkntp4BYX+3IrzRfWHvmiCeMuGiIjEWrCk9k0Rp7+b6np6ensWLF20bHh72yzTaRhIgATN//tKztM5vAC7RWlshMNYiS+8Wkzb+lzj9sPX1n09WoWhCVT5tKaUUIJ5Ryq4dHBw8UCsJopb4c845p8/3zVZr7QJjjC+EcMPENEwCSoJCQxFuhwFRJKexVIhGa30ppQsMeJ56/d69e4crNMsyE8SKFSsSvq8frSXeWkvlp9lljMFa25D4VqrQDvFhaxupUR2TXWO0b61dUCjoR/v6ViQqdKsyDmilvK+AuLqW+GYnXf9ZsxOoX9emKIc+vxVW1F3KWusrpfqkzKRPnTr5BKAEwNln/9V5xgQ7jDFGCCGttSIK8VE22uj/dsCx2clHwaQ6a2EBI6WUUjoX7Nu354+yJMLBeiFEZY2ovbkeiNq9aoloFxyjiHejNY1Ut7ym6kAYE6wHEAsWLOgvFvWLQEetd9EIgdsR3UYnXQ9c7eh5BeiagWYUibEVpwEysZizVAaBXS2E6LDWmkbEtwtcFc7Xb6YZgIWdWCOimqlQRCkTZTXoCAK72rHWXlHmim12avUPbnXCje5tptdh3zUiqBkzW2FELa/AXiGtNUsqJqFdM1TL8bDftaozHfSfxgmH7rvmXgFWWMsSKYTopcbNC+NiPcjUflYvDdNB/hAHpiUjWqljEzUAbK+0thQPRNX7Zm5rI8Ib3dfOSYatbSLeLf2HmmhVORMhazha17ua0xXFKCfUDODqI8OpEWFjaQuXrlKQ05TTUUzONMXwz2JYO/5JM5Vxomy4nqvt6Ot0rlYBUiu3O4q5rITTMqqr2yqim853JdWzVRWMat/rnbJGkWE0d7tGAhqhf6MHSymnODthxE617RZZStvgOgpjwRgQwoA1GGvK/4tQkA0jTEpZjUZD4oCGe3TaMUlSSnzfR2tNLBYL5XwjxPdcRWA9pBNjZtrlxLihOyHxXBgdD8jmLdYGuKqA1j5ag5ThJrZ+v9lsllgsNkVVwxwuWxYBJ4ouVojP5/PMmjWLVCrFgQMHcF23ZcAkhCWeSOLrOOfN91i5zOPhrTmuutDhY1d7xD3L8bEY/3fQsnWn5qldcU5lingyS6FYRErZUjKNtSxZvJih4WHy+TyO47RUDVEGAZVOd98MdIia9G4jwDPGoJTinrvv4k1XXsnDDz+C4zhTTkdMJOdwJHiJLro7O/j4Wo9/e0+CHzxZ4KqLHT7/foeZCU0qBrN74Nx5ktUXK16/3GE85zB0wkMJS7FYnLKfyv9KKQqFAnPmzOGxRzeRTCZ58sktJBKJKerQIJgTYDOyAgZh6G+tRSnF2NgY161bx99cfDH3//CH+EFQxYNGjpISFifWxdlnJLj7X1yuvzbGzd8ZZ95pcOO7HcZHA8YLkCtqir4BYUEK5p8u+eS7PN5+qYcTS9PZkZpETC0WWGuJx+MMDQ3x+OM/5f3r1nH55ZczOjqKUipavNDXd9YIiDPKwZBoBBqFQoHTTz+dxzZt5LnnnuO6D15PV1cXvu+X1gmB6zgTEmAN8WSauWekuOtGj3mLBPdtCPjpMz4bPhtjfCwABI6CWKfk2FHY+LRh686AIycMnitIJwVDr2pOjCuy4yfIF4olAC1fvu8D4LouxWKRnp4eHtu0ib1797Duug9Mwaip5kcIsIdlI/Cr5biUklwux9veupqenh7uuvseHMchl8uxfPlyNjzyCAvmzSOfz1clIhbzEDLGp97pMG+u5eRBwwPbfG55t4spBgQaUh0SHJcvP6RZ84UCT+/WXL1C8d0b4jz0yTjf/ajH5v9I8NZLJFZ24KoJK5TJZLhm7Vq+d9+9eJ6H53kcPHiQH9x/P5dd9louuvBCMpnMJPyYilO24gfIpg6G1ppUKsWqVavYsWMHO55/nmQqiZSSm268kf7+fsbHxye9LJFIoi04CgJP8NNnDP29gnMXQL5g6Trd5fe7Bas/m2XnPs23Pupxzycc1l4B80/TxFwfTwV0xQ3r3+lw1iwX6cShBsFz+Rx/+4Y38I/v/QfGxsZIpVL87Oc/J5vNceUb30gQBFFiAWQpD0Kobc0XCvT397No4UJ+89vfks/nKeQLXHTRRbzmNSu448472bN3bxl4NEI6zOh0Wftaj83PGpxOxa+eD1jzGoXolnjxGLd/P+Bj38rx0be63Lfe46/7DOOnNONjllzRonUJo8bGLT09lmte5xDYGEoJtNakOzv5yU828sTPfsa7rrmG3t5ehBAcOHCAnbt2cemKS+lIpaYwYbJfQCUWaJ769otF5s+bRzwR53937kQpRdH3uWLlSsbGxvjVr39NR0cHxhgEoK3L2acJPvNPHjtfMXzl2z6nspKeLsXDmw1vu6XAC/sNm/49wZrLYfykT7ZgUAocAQJLxR45EqyvufICwYxOFyGdqhoEgWbTpkeZM2cOy5cto1gsUiwW2bXrBc7q72dmby9BEDTMKFVUwFomB0ONHAZjDLNnz8Yv+oyMHEaUAe/cpUsYHBzk8OHDVX9AyhJPz5uvSM/QfPMjHtt3BbxyxPC5+4s8+puAD7/F4fs3e8zsCBg9oSdt0JTLnFaA1RaLoVCwnNUL/b0Cg4MQJQJi8Ri7XniBXDbLkiWL0SWxYf/+/SSTSXp6egjKlqrZ5YQlQGu5lU534gc+uVwOIQSe59HT08OhkRGKxSLxeBytNVYIlJLMTEv8jGDhuYJPX+vyjcd97v2MC44FIWFM48UFXkKCtmU7LKiWia2hkpy2WGTKMvc0wY49ElXel6MUp06eYiyTYdasWVXRHh0dRQhJMpGIFLY7zTysKnBYkEJWzVDV1is16T5joDMluPfJIhu2ByTjlkxWoK3k8/caYsLSmTR0JQUdMUEyDglPkPAEMRdcp/SjMGUPT5D3Lb61jOdBKYH1a0rnorzPmtq6VKXap67zHcKyU06UQsSp0VFisRgdnZ1YW/LOjh47xplnnlk9fSEESkImZ1l/rctlyxTDrxq2PGfZPWyZPVMyNKI5eNRQ8C3ZgiFXMPhaYJGlwEhbrBDoQGMBJUtpfNexvDoqiTmQLZZLWVozY0Y36XQnh48cgVKWk5k9M9FaMzY2VjXLzSJDJyyfbq3FGoOUioOHDuI4Dn19c3j++ecxxrBz5y6u/+AH6O/vY2BgkGQiARgCbckVYOFcw8JlCmEFw8c0b3+t5LROoMuBUQ2+KRWzNWgjCLTF16C1QFsHhEAKcCUkYpJrv1TkwGGNFFTjkuXLlhOPJ3jhxRdRSqG1ZsGC+YyOnuL48eM4ZeesWa6gKUIYa/E8l8HBV8hkMlxw/vkYY3A9j63btuG6Lm+56ipyuRxSKYyxSGF4do8BR/KjjZpP35dnzyHL9f8Z8KZ/9bn1O0XGM6UkdGbckC9qtA6QwhB3DKm4oSthSccNqZihI2EZetWw95CPI0qSobXG8zzWXH01+/btZ+fOXbiuSzKZ5Lxly9g7MMjx48dxXbdFpGuRVdxp4DCUvLoYBw4c4MWXXuKKlStJp9PEPI8dO3bw31u38s833MAF55/P+Pg4CImkyJ6Dmo1bDN98POCW9ybo74W7P+bwpQ8pBg9Z3n5LgR2vQMfMUk5AW4G1JZ3XgSEoS4XvAzHJUy8G/OmEj7U+UjqMjo5yzTVrefObV/HgQw9x/PgJtNYsWriQhYsWsX3705M808a5DiZLQFgxUylFNpdj8+YnWLp0CZdf/rqqm/nVr93B7373+5oXCHRQ5GQm4FN3FfjIWxxWXQlKGp7bG3DeIvivTzp8eLXDui/lue8JQ6rHwXPBDzQWi5ACRKmdx3EthSw8uM1H2iI6MGUXVuD7ARs2/JgHHnyQdLqTfD7PmjVXo4OALVu24HketkEQVesHAIjZs/tHhJgIhhpZA9/36e7u5rFNGxkZGeHav39PVecKhULVHzfGYowmmUwgnA6+9/E4r7tMcNeDmmcHLN+5STF6QpOeqdg9KPnINwqcMwe++D6HWb0GM24o+GCtJLCQnunw9UcCbvtRFmXG8ANTPZhCoYDWmmQySTabZfGiRWza+GN++cst3HDjjXSWATskiWLLpB1WnZ1dN5cLo2FNU3iey5EjfwJg3br3kcvl2L79aZLJJK7rTgqLhRDoIEAIyYtDkqvOV1y0WPHVDT6XnOPQdzqMnrT09cK1V8T4n5cNtz7scyoj6J+l6O2WuHFJLK345XbNLQ/4oLMUin7VqbHW4jhOKeIrY9Ltt91KX18/n1q/nmPHjlX1v1lxRAgyYvbsvhFrOWOCK+GNSb7vc+89dzOrt5d3rPm7hhXjygulAJxOzl8Q595PJ3huJ3xzc55HPxejmPXxffA8RaxT8cfdmm9vDtg9pOmbJTh3bskCPLBVc3J0nGIhixByiqmWUpLNZjl36VI2bfwxX/nqHdxx553MmDGj6hk2ycYK4HAkBlSYUPSLdKW7SKWSjIyUXGBjzKTiyYQLbXEUoDqY0xvntuuSPPFMgKs0X/yQi8lq/KDk/MVTAlKK4jHYsF1z64+KHB8zxGSWbHYcKVXLAmp/Xx/DBw9GzQhPZgCIMyp182Y1PiEEQRBUzVCzMvbEKYFUCaQTZ+WyBH8Y8HnzhYpPrPVIxyzWCE5mLQOH4endht/s0hw4UiCbzZDLFRBStqz7VzAhFotFrQ9UMUDMnt0/AkRiQEXsGpWmwkpYFd9eKYUWMWZ0xskWJb1diu4UWCsYzVmOndLkCgHCFtB+rpqKq09tR2mri1A4qTLAaacUXp8tilIlKiUwJIE2QJbjJ3K4juLwnxSHrCgFO1gEGmE02pSks9aNjVINjlLRmnpI4EzuuW2eHG3VmNSqQaLUxlqy+RBMZJ2odHzKUkjdQPXaqSa3czWsDrcqStY3PEQpVE5NtYtp9RlF7SaL2oMkp9N80G6tP0otP6wps9V+mklfFGlwonA2rMTUqmLbTDIa1e3+nMas6bTuTaoOR+nHjdrg2OjUojKmVWW41UG014JTJwHtdmS1alJudtrTbZmNstdGzA5rwZMgdFhpLCpnG5WzozRRtDrZsIatZo1cbTJRS+BoTT2zrb6dv1TbS5SOryig3Kh/KOQdtjxkcVQCL5UqkyUGNGpEitKu1s7ESJRO0+mO3DSThhq6yvSKl6QQbCsnVkUz+xrFvrdqtmpkpyubjtLZFbW5OoIvIQAhpdwmEwlvs7U2I8rTRo28sL9kV2eYsxImvu10jEUZvSmLvwQyiYS3WQ4MDAwJIR6veKVRzV2YdITpXhTRbIex7Q5n1azTQgiklI8PDAwMydIX6vaaGNm26spqhfhhHl2zyC2sHTcM7FrhT4gk2crMgOep2ytjc2ps7ORIOt01Uwi5whgTVMbpwtpf2mmtizjOErlnsNb/CDO/YS01QKCUcqTkG0NDQ/cBqjI+pqS068H+oTxd5UcNLqbb/zvd/sNmzdvNwRpfSulaa/8gpVhfmSatDBHa4eHhXDIZewcwIMQEE6IEQVEdk2Zi2yyynE6ned07/TJNA0ol3jE8PJyr0D1lcPLMM+efBYUNIC4xxtjytKgERLuOSqOCZC2ItQLEZsOZEcBz0uCkEDwDsbUjI5MHJ1XdDTKTOXGyu7vrfhCdIC6VsjpFZurnblu5p1HEu50gqRHy1zHXCiEqe5RCCClKJfuvKyXee+jQ/mP188NNh6f7++dfrLV/kzFmNdDdanYnyhhNFEdqusFSXfh+Ugix2XXl14aGhkKHp8PeMGl8fu7cuWcHgVmltVlpLUuAXrBeI/e5BnRqRuhbdZ9PbKV5nsGGbVuAKArBUeAlpeRTjiN/sX///n20GJ//f+phmCA6CaHQAAAAAElFTkSuQmCC";
	var _hoisted_1$11 = { class: "flex h-full min-h-0 flex-col" };
	var _hoisted_2$11 = ["onClick"];
	var _hoisted_3$10 = { class: "flex items-center gap-1.5" };
	var _hoisted_4$10 = {
		key: 0,
		class: "rounded bg-sp-bool/15 px-1.5 py-0.5 text-[10px] text-sp-bool"
	};
	var _hoisted_5$8 = {
		key: 1,
		class: "rounded bg-sp-bool/15 px-1.5 py-0.5 text-[10px] text-sp-bool",
		title: "二进制响应(protobuf / 图片等),详情页可解析或查看 Hex"
	};
	var _hoisted_6$8 = {
		key: 2,
		class: "rounded bg-sp-warn/15 px-1.5 py-0.5 text-[10px] text-sp-warn"
	};
	var _hoisted_7$8 = {
		key: 3,
		class: "ml-auto shrink-0 whitespace-nowrap rounded bg-sp-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-sp-accent-fg",
		title: "全文搜索命中处数"
	};
	var _hoisted_8$6 = ["title"];
	var _hoisted_9$5 = { class: "mt-0.5 font-mono text-[10px] text-sp-ghost" };
	var _hoisted_10$5 = {
		key: 1,
		class: "flex h-48 flex-col items-center justify-center gap-2 px-6 text-center"
	};
	var _hoisted_11$5 = { class: "text-xs text-sp-faint" };
	var _hoisted_12$5 = { class: "text-[10px] text-sp-ghost" };
	var ROW$2 = 72;
	var OVERSCAN$4 = 8;
	var STICK_THRESHOLD = 12;
	var RecordList_default = defineComponent({
		__name: "RecordList",
		props: {
			records: {},
			total: {},
			hits: {}
		},
		emits: ["select"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			function hitLabel(id) {
				const n = props.hits?.get(id);
				return n == null ? "" : n >= 1e3 ? "999+" : String(n);
			}
			const viewport = ref(null);
			const scrollTop = ref(0);
			const viewportH = ref(600);
			let stick = true;
			let ro = null;
			const start = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW$2) - OVERSCAN$4));
			const windowSize = computed(() => Math.ceil(viewportH.value / ROW$2) + 16);
			const end = computed(() => Math.min(props.records.length, start.value + windowSize.value));
			const visible = computed(() => {
				store.version;
				return props.records.slice(start.value, end.value);
			});
			const offsetY = computed(() => start.value * ROW$2);
			const totalHeight = computed(() => props.records.length * ROW$2);
			function saveScroll(el) {
				scrollTop.value = el.scrollTop;
				store.listScrollTop = el.scrollTop;
				store.listStick = stick;
			}
			function onScroll() {
				const el = viewport.value;
				if (!el) return;
				stick = el.scrollTop + el.clientHeight >= el.scrollHeight - STICK_THRESHOLD;
				saveScroll(el);
			}
			async function onRecordsChange() {
				await nextTick();
				const el = viewport.value;
				if (!el) return;
				const max = Math.max(0, el.scrollHeight - el.clientHeight);
				if (stick) el.scrollTop = max;
				else if (el.scrollTop > max) el.scrollTop = max;
				saveScroll(el);
			}
			watch(() => props.records, onRecordsChange);
			watch(() => [
				store.filter,
				store.methodFilter,
				store.statusFilter,
				store.contentSearch
			], async () => {
				stick = false;
				store.listStick = false;
				store.listScrollTop = 0;
				await nextTick();
				const el = viewport.value;
				if (el) el.scrollTop = 0;
				scrollTop.value = 0;
			});
			onMounted(() => {
				const el = viewport.value;
				if (!el) return;
				viewportH.value = el.clientHeight || viewportH.value;
				ro = new ResizeObserver(() => {
					viewportH.value = el.clientHeight || viewportH.value;
				});
				ro.observe(el);
				stick = store.listStick;
				const max = Math.max(0, el.scrollHeight - el.clientHeight);
				el.scrollTop = stick ? max : Math.min(store.listScrollTop, max);
				saveScroll(el);
			});
			onBeforeUnmount(() => {
				ro?.disconnect();
				ro = null;
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$11, [createBaseVNode("div", {
					ref_key: "viewport",
					ref: viewport,
					class: "sp-scroll flex-1 overflow-y-auto",
					onScrollPassive: onScroll
				}, [__props.records.length ? (openBlock(), createElementBlock("div", {
					key: 0,
					style: normalizeStyle({
						height: `${totalHeight.value}px`,
						position: "relative"
					})
				}, [createBaseVNode("div", { style: normalizeStyle({ transform: `translateY(${offsetY.value}px)` }) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(visible.value, (r) => {
					return openBlock(), createElementBlock("div", {
						key: r.id,
						style: normalizeStyle({ height: `${ROW$2}px` }),
						class: normalizeClass(["cursor-pointer overflow-hidden border-l-2 px-3 py-2 transition-colors", r.id === unref(store).selectedId ? "sp-on-soft border-sp-accent bg-sp-accent-soft" : "border-transparent hover:bg-sp-hover"]),
						onClick: ($event) => emit("select", r.id)
					}, [
						createBaseVNode("div", _hoisted_3$10, [
							createBaseVNode("span", { class: normalizeClass(["rounded px-1.5 py-0.5 font-mono text-[10px] font-bold", unref(methodClass)(r.method)]) }, toDisplayString(r.method), 3),
							createBaseVNode("span", { class: normalizeClass(["rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold", unref(statusClass)(r.status)]) }, toDisplayString(r.status || "ERR"), 3),
							r.streamed ? (openBlock(), createElementBlock("span", _hoisted_4$10, "流")) : createCommentVNode("", true),
							r.binary ? (openBlock(), createElementBlock("span", _hoisted_5$8, "bin")) : createCommentVNode("", true),
							r.oversized ? (openBlock(), createElementBlock("span", _hoisted_6$8, "大")) : createCommentVNode("", true),
							hitLabel(r.id) ? (openBlock(), createElementBlock("span", _hoisted_7$8, toDisplayString(hitLabel(r.id)) + " 处", 1)) : createCommentVNode("", true),
							createBaseVNode("span", { class: normalizeClass(["font-mono text-[10px] text-sp-faint", hitLabel(r.id) ? "ml-1" : "ml-auto"]) }, toDisplayString(unref(fmtBytes)(r.size)), 3)
						]),
						createBaseVNode("div", {
							class: normalizeClass(["mt-1 truncate font-mono text-xs", r.id === unref(store).selectedId ? "text-sp-fg" : "text-sp-body"]),
							title: r.url
						}, toDisplayString(unref(shortUrl)(r.url)), 11, _hoisted_8$6),
						createBaseVNode("div", _hoisted_9$5, toDisplayString(unref(fmtDuration)(r.duration)) + " · " + toDisplayString(unref(relTime)(r.ts)), 1)
					], 14, _hoisted_2$11);
				}), 128))], 4)], 4)) : (openBlock(), createElementBlock("div", _hoisted_10$5, [
					_cache[0] || (_cache[0] = createBaseVNode("svg", {
						class: "h-8 w-8 text-sp-ghost",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [createBaseVNode("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })], -1)),
					createBaseVNode("p", _hoisted_11$5, toDisplayString(__props.total ? unref(store).contentSearch ? "无内容命中" : "无匹配记录" : "暂无捕获记录"), 1),
					createBaseVNode("p", _hoisted_12$5, toDisplayString(__props.total ? unref(store).contentSearch ? "试试更短的关键词,或切回「全文」旁的模式只过滤 URL" : "试试放宽关键词,或把方法 / 状态筛选切回“全部”" : "页面发出的 fetch / XHR 请求会自动出现在这里"), 1)
				]))], 544)]);
			};
		}
	});
	var _hoisted_1$10 = { class: "flex shrink-0 items-center gap-1 border-b border-sp-border bg-sp-elev px-3 py-1.5" };
	var _hoisted_2$10 = ["disabled", "title"];
	var _hoisted_3$9 = ["disabled"];
	var _hoisted_4$9 = ["disabled"];
	var _hoisted_5$7 = {
		key: 1,
		class: "shrink-0 font-mono text-[11px] text-sp-warn",
		title: "命中数达到上限,请细化关键词"
	};
	var _hoisted_6$7 = ["title"];
	var _hoisted_7$7 = {
		key: 3,
		class: "shrink-0 font-mono text-[11px] text-sp-faint",
		title: "扫描耗时"
	};
	var ON = "bg-sp-accent-soft text-sp-accent-fg";
	var OFF = "text-sp-muted hover:bg-sp-hover hover:text-sp-fg";
	var TOGGLE = "h-7 rounded-md px-1.5 font-mono text-[11px] whitespace-nowrap transition-colors select-none";
	var BodySearch_default = defineComponent({
		name: "BodySearch",
		__name: "BodySearch",
		props: {
			s: {},
			total: {},
			canScope: { type: Boolean }
		},
		emits: [
			"run",
			"next",
			"prev",
			"close"
		],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const input = ref(null);
			async function focusInput() {
				await nextTick();
				input.value?.focus();
				input.value?.select();
			}
			watch(() => props.s.open, (v) => {
				if (v) focusInput();
			}, { immediate: true });
			function onKey(e) {
				if (e.key === "Enter") {
					e.preventDefault();
					if (e.shiftKey) emit("prev");
					else emit("next");
				} else if (e.key === "Escape") {
					e.stopPropagation();
					emit("close");
				}
			}
			const counter = computed(() => {
				if (props.s.scanning) return `${Math.round(props.s.progress * 100)}%`;
				if (props.total) return `${props.s.active + 1} / ${props.total}`;
				return props.s.query ? "无结果" : "0 / 0";
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$10, [
					_cache[13] || (_cache[13] = createBaseVNode("svg", {
						class: "h-3.5 w-3.5 shrink-0 text-sp-faint",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [createBaseVNode("circle", {
						cx: "11",
						cy: "11",
						r: "8"
					}), createBaseVNode("path", { d: "m21 21-4.3-4.3" })], -1)),
					withDirectives(createBaseVNode("input", {
						ref_key: "input",
						ref: input,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => __props.s.query = $event),
						spellcheck: "false",
						placeholder: "搜索响应体",
						title: "搜索响应体(Ctrl+F 唤起,Enter 下一个)",
						class: "h-7 min-w-16 flex-1 truncate rounded-md bg-sp-input px-2 font-mono text-xs text-sp-fg outline-none ring-sp-border placeholder:text-sp-faint focus:ring-1",
						onKeydown: onKey
					}, null, 544), [[vModelText, __props.s.query]]),
					createBaseVNode("button", {
						class: normalizeClass([TOGGLE, __props.s.ignoreCase ? ON : OFF]),
						title: "区分大小写",
						onClick: _cache[1] || (_cache[1] = ($event) => __props.s.ignoreCase = !__props.s.ignoreCase)
					}, "Aa", 2),
					createBaseVNode("button", {
						class: normalizeClass([TOGGLE, __props.s.regex ? ON : OFF]),
						title: "正则表达式",
						onClick: _cache[2] || (_cache[2] = ($event) => __props.s.regex = !__props.s.regex)
					}, ".*", 2),
					createBaseVNode("button", {
						class: normalizeClass([TOGGLE, __props.s.word ? ON : OFF]),
						title: "全词匹配",
						onClick: _cache[3] || (_cache[3] = ($event) => __props.s.word = !__props.s.word)
					}, "全词", 2),
					withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => __props.s.scope = $event),
						disabled: !__props.canScope,
						class: "h-7 rounded-md bg-sp-input px-1 font-mono text-[11px] text-sp-body outline-none disabled:cursor-not-allowed disabled:opacity-40",
						title: __props.canScope ? "搜索范围(基于 JSON 偏移索引)" : "需先构建 JSON 索引树"
					}, [..._cache[9] || (_cache[9] = [
						createBaseVNode("option", { value: "all" }, "全部", -1),
						createBaseVNode("option", { value: "key" }, "仅键", -1),
						createBaseVNode("option", { value: "value" }, "仅值", -1)
					])], 8, _hoisted_2$10), [[vModelSelect, __props.s.scope]]),
					createBaseVNode("span", { class: normalizeClass(["w-[88px] shrink-0 text-center font-mono text-[11px]", __props.s.scanning ? "text-sp-muted" : __props.total ? "text-sp-fg" : "text-sp-faint"]) }, toDisplayString(counter.value), 3),
					__props.total ? (openBlock(), createElementBlock("button", {
						key: 0,
						class: normalizeClass([TOGGLE, __props.s.showList ? ON : OFF]),
						title: "结果列表(JSONPath + 上下文)",
						onClick: _cache[5] || (_cache[5] = ($event) => __props.s.showList = !__props.s.showList)
					}, "列表", 2)) : createCommentVNode("", true),
					createBaseVNode("button", {
						title: "上一个(Shift+Enter)",
						class: "flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:cursor-not-allowed disabled:opacity-40",
						disabled: !__props.total,
						onClick: _cache[6] || (_cache[6] = ($event) => emit("prev"))
					}, [..._cache[10] || (_cache[10] = [createBaseVNode("svg", {
						class: "h-3.5 w-3.5",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [createBaseVNode("path", { d: "m18 15-6-6-6 6" })], -1)])], 8, _hoisted_3$9),
					createBaseVNode("button", {
						title: "下一个(Enter)",
						class: "flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:cursor-not-allowed disabled:opacity-40",
						disabled: !__props.total,
						onClick: _cache[7] || (_cache[7] = ($event) => emit("next"))
					}, [..._cache[11] || (_cache[11] = [createBaseVNode("svg", {
						class: "h-3.5 w-3.5",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [createBaseVNode("path", { d: "m6 9 6 6 6-6" })], -1)])], 8, _hoisted_4$9),
					__props.s.reachedMax ? (openBlock(), createElementBlock("span", _hoisted_5$7, "已截断")) : __props.s.error ? (openBlock(), createElementBlock("span", {
						key: 2,
						class: "max-w-40 truncate font-mono text-[11px] text-sp-err",
						title: __props.s.error
					}, toDisplayString(__props.s.error), 9, _hoisted_6$7)) : !__props.s.scanning && __props.total && __props.s.elapsedMs ? (openBlock(), createElementBlock("span", _hoisted_7$7, toDisplayString(__props.s.elapsedMs) + "ms", 1)) : createCommentVNode("", true),
					createBaseVNode("button", {
						title: "关闭搜索(Esc)",
						class: "flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg",
						onClick: _cache[8] || (_cache[8] = ($event) => emit("close"))
					}, [..._cache[12] || (_cache[12] = [createBaseVNode("svg", {
						class: "h-3.5 w-3.5",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [createBaseVNode("path", { d: "M18 6 6 18" }), createBaseVNode("path", { d: "m6 6 12 12" })], -1)])])
				]);
			};
		}
	});
	var jsContent = "(function() {\n	var ScanAbortedError = class extends Error {\n		constructor() {\n			super(\"scan aborted\");\n			this.name = \"AbortError\";\n		}\n	};\n	function isWordChar(c) {\n		return c >= \"a\" && c <= \"z\" || c >= \"A\" && c <= \"Z\" || c >= \"0\" && c <= \"9\" || c === \"_\" || c === \"$\";\n	}\n	function isWordBoundary(hay, i, len) {\n		const before = i > 0 ? hay[i - 1] : \"\";\n		const after = i + len < hay.length ? hay[i + len] : \"\";\n		return !isWordChar(before) && !isWordChar(after);\n	}\n	/**\n	* 纯扫描核心:收集 [from, to) 窗口内的命中,返回下一片的起始位置。\n	* 不碰 DOM、不依赖闭包,主线程分片与 Worker 共用这一份逻辑。\n	*/\n	function scanWindow(hay, needle, re, from, to, word, maxHits, accept, offsets, lens) {\n		if (re) {\n			re.lastIndex = from;\n			let m;\n			while ((m = re.exec(hay)) !== null) {\n				if (m.index >= to) break;\n				const len = m[0].length;\n				if (!word || isWordBoundary(hay, m.index, len)) {\n					if (!accept || accept(m.index, len)) {\n						offsets.push(m.index);\n						lens.push(len);\n						if (offsets.length >= maxHits) break;\n					}\n				}\n				if (len === 0) re.lastIndex++;\n			}\n			return to;\n		}\n		let i = hay.indexOf(needle, from);\n		while (i !== -1 && i < to) {\n			const len = needle.length;\n			if (!word || isWordBoundary(hay, i, len)) {\n				if (!accept || accept(i, len)) {\n					offsets.push(i);\n					lens.push(len);\n					if (offsets.length >= maxHits) break;\n				}\n			}\n			i = hay.indexOf(needle, i + len);\n		}\n		return i > to ? i : to;\n	}\n	function yieldToMain() {\n		const sched = globalThis.scheduler;\n		if (sched?.yield) return sched.yield();\n		return new Promise((r) => setTimeout(r, 0));\n	}\n	/** 分片扫描:边扫边回报进度,可被 signal 中断;主线程与 Worker 都调用它 */\n	async function scanText(text, query, o = {}) {\n		const offsets = [];\n		const lens = [];\n		if (!text || !query) return {\n			offsets,\n			lens\n		};\n		let re = null;\n		if (o.regex) try {\n			re = new RegExp(query, o.ignoreCase ? \"gi\" : \"g\");\n		} catch (e) {\n			throw new Error(`正则无效:${e instanceof Error ? e.message : String(e)}`);\n		}\n		const lower = !!o.ignoreCase && !o.regex;\n		const hay = lower ? text.toLowerCase() : text;\n		const needle = lower ? query.toLowerCase() : query;\n		const maxHits = o.maxHits ?? 1e3;\n		const chunk = o.chunk ?? 1e6;\n		let pos = 0;\n		while (pos < text.length) {\n			if (o.signal?.aborted) throw new ScanAbortedError();\n			const to = Math.min(pos + chunk, text.length);\n			pos = scanWindow(hay, needle, re, pos, to, !!o.word, maxHits, o.accept, offsets, lens);\n			o.onProgress?.(Math.min(pos, text.length), text.length);\n			if (offsets.length >= maxHits) break;\n			await yieldToMain();\n		}\n		return {\n			offsets,\n			lens\n		};\n	}\n	// src/ui/jsonIndex.ts\n	/** keys 数组里\"无键\"(数组元素 / 根)的哨兵 */\n	const NO_KEY = 0xffffffff;\n	var JsonIndexError = class extends Error {\n		/** 出错位置的字符偏移 */\n		offset;\n		constructor(message, offset) {\n			super(`${message}(偏移 ${offset})`);\n			this.offset = offset;\n		}\n	};\n	const isWs = (c) => c === 32 || c === 9 || c === 10 || c === 13;\n	const isDigit = (c) => c >= 48 && c <= 57;\n	/** 从开引号扫到闭引号之后,处理反斜杠转义 */\n	function scanString(text, i, n) {\n		let j = i + 1;\n		while (j < n) {\n			const c = text.charCodeAt(j);\n			if (c === 92) j += 2;\n			else if (c === 34) return j + 1;\n			else j++;\n		}\n		throw new JsonIndexError(\"字符串未闭合\", i);\n	}\n	function scanNumber(text, i, n) {\n		let j = i;\n		if (text.charCodeAt(j) === 45) j++;\n		let digits = 0;\n		while (j < n && isDigit(text.charCodeAt(j))) {\n			j++;\n			digits++;\n		}\n		if (!digits) throw new JsonIndexError(\"数字格式错误\", i);\n		if (j < n && text.charCodeAt(j) === 46) {\n			j++;\n			while (j < n && isDigit(text.charCodeAt(j))) j++;\n		}\n		if (j < n && (text.charCodeAt(j) === 101 || text.charCodeAt(j) === 69)) {\n			j++;\n			if (j < n && (text.charCodeAt(j) === 43 || text.charCodeAt(j) === 45)) j++;\n			let e = 0;\n			while (j < n && isDigit(text.charCodeAt(j))) {\n				j++;\n				e++;\n			}\n			if (!e) throw new JsonIndexError(\"数字格式错误\", i);\n		}\n		return j;\n	}\n	/** 顺序扫描构建索引;每处理 chunk 字符让出一次主线程,可中断 */\n	async function buildJsonIndex(text, o = {}) {\n		const n = text.length;\n		const starts = [];\n		const ends = [];\n		const parents = [];\n		const keys = [];\n		const ords = [];\n		const kinds = [];\n		const firstChild = [];\n		const nextSibling = [];\n		const keyStarts = [];\n		const keyEnds = [];\n		const stack = [];\n		const chunk = o.chunk ?? 1e6;\n		let nextYield = chunk;\n		function push(start, end, parent, key, ord, kind) {\n			const id = starts.length;\n			starts.push(start);\n			ends.push(end);\n			parents.push(parent ? parent.node : -1);\n			keys.push(key);\n			ords.push(ord);\n			kinds.push(kind);\n			firstChild.push(-1);\n			nextSibling.push(-1);\n			if (parent) {\n				if (parent.lastChild === -1) firstChild[parent.node] = id;\n				else nextSibling[parent.lastChild] = id;\n				parent.lastChild = id;\n			}\n			return id;\n		}\n		/** 解析一个值,返回值结束后的偏移 */\n		function parseValue(i, parent, key, ord) {\n			const c = text.charCodeAt(i);\n			if (c === 123 || c === 91) {\n				const node = push(i, i + 1, parent, key, ord, c === 123 ? 0 : 1);\n				stack.push({\n					node,\n					isObject: c === 123,\n					pendingValue: false,\n					pendingKey: NO_KEY,\n					childCount: 0,\n					lastChild: -1,\n					allowComma: false\n				});\n				return i + 1;\n			}\n			let end;\n			let kind;\n			if (c === 34) {\n				end = scanString(text, i, n);\n				kind = 2;\n			} else if (c === 45 || isDigit(c)) {\n				end = scanNumber(text, i, n);\n				kind = 3;\n			} else if (text.startsWith(\"true\", i) || text.startsWith(\"null\", i)) {\n				end = i + 4;\n				kind = 4;\n			} else if (text.startsWith(\"false\", i)) {\n				end = i + 5;\n				kind = 4;\n			} else throw new JsonIndexError(\"非法字符\", i);\n			push(i, end, parent, key, ord, kind);\n			return end;\n		}\n		let i = 0;\n		while (i < n) {\n			if (i >= nextYield) {\n				if (o.signal?.aborted) throw new ScanAbortedError();\n				o.onProgress?.(i, n);\n				await yieldToMain();\n				nextYield = i + chunk;\n			}\n			while (i < n && isWs(text.charCodeAt(i))) i++;\n			if (i >= n) break;\n			const top = stack[stack.length - 1];\n			if (!top) {\n				i = parseValue(i, null, NO_KEY, 0);\n				if (stack.length) continue;\n				while (i < n && isWs(text.charCodeAt(i))) i++;\n				if (i < n) throw new JsonIndexError(\"根值之后有多余内容\", i);\n				break;\n			}\n			const c = text.charCodeAt(i);\n			if (c === (top.isObject ? 125 : 93)) {\n				if (top.isObject && top.pendingValue) throw new JsonIndexError(\"对象成员缺少值\", i);\n				if (top.childCount > 0 && !top.allowComma) throw new JsonIndexError(\"末尾多余逗号\", i);\n				ends[top.node] = i + 1;\n				stack.pop();\n				i++;\n				continue;\n			}\n			if (c === 44) {\n				if (!top.allowComma) throw new JsonIndexError(\"逗号位置错误\", i);\n				i++;\n				top.allowComma = false;\n				continue;\n			}\n			if (top.isObject) {\n				if (top.pendingValue) {\n					i = parseValue(i, top, top.pendingKey, top.childCount);\n					top.childCount++;\n					top.pendingValue = false;\n					top.allowComma = true;\n				} else {\n					if (c !== 34) throw new JsonIndexError(\"对象键必须是字符串\", i);\n					const keyStart = i;\n					let j = scanString(text, i, n);\n					while (j < n && isWs(text.charCodeAt(j))) j++;\n					if (text.charCodeAt(j) !== 58) throw new JsonIndexError(\"对象键之后缺少冒号\", j);\n					top.pendingKey = keyStart;\n					top.pendingValue = true;\n					keyStarts.push(keyStart);\n					keyEnds.push(j);\n					i = j + 1;\n				}\n			} else {\n				i = parseValue(i, top, NO_KEY, top.childCount);\n				top.childCount++;\n				top.allowComma = true;\n			}\n		}\n		if (stack.length) throw new JsonIndexError(\"容器未闭合\", starts[stack[stack.length - 1].node]);\n		if (!starts.length) throw new JsonIndexError(\"内容为空\", 0);\n		o.onProgress?.(n, n);\n		return {\n			count: starts.length,\n			starts: Uint32Array.from(starts),\n			ends: Uint32Array.from(ends),\n			parents: Int32Array.from(parents),\n			keys: Uint32Array.from(keys),\n			ords: Uint32Array.from(ords),\n			kinds: Uint8Array.from(kinds),\n			firstChild: Int32Array.from(firstChild),\n			nextSibling: Int32Array.from(nextSibling),\n			keyStarts: Uint32Array.from(keyStarts),\n			keyEnds: Uint32Array.from(keyEnds)\n		};\n	}\n	// src/ui/search.worker.ts\n	const post = (msg, transfer = []) => {\n		self.postMessage(msg, transfer);\n	};\n	const jobs = /* @__PURE__ */ new Map();\n	let seq = 0;\n	self.addEventListener(\"message\", (e) => {\n		const req = e.data;\n		if (req.type === \"abort\") {\n			jobs.get(req.id)?.abort();\n			jobs.delete(req.id);\n			return;\n		}\n		const id = req.id ?? ++seq;\n		const ctl = new AbortController();\n		jobs.set(id, ctl);\n		const progress = (d, t) => post({\n			id,\n			type: \"progress\",\n			p: t ? d / t : 1\n		});\n		(async () => {\n			try {\n				if (req.type === \"scan\") {\n					const r = await scanText(req.text ?? \"\", req.query ?? \"\", {\n						ignoreCase: req.ignoreCase,\n						regex: req.regex,\n						word: req.word,\n						maxHits: req.maxHits,\n						signal: ctl.signal,\n						onProgress: progress\n					});\n					post({\n						id,\n						type: \"done\",\n						offsets: r.offsets,\n						lens: r.lens\n					});\n				} else {\n					const idx = await buildJsonIndex(req.text ?? \"\", {\n						signal: ctl.signal,\n						onProgress: progress\n					});\n					const buffers = Object.values(idx).filter((v) => ArrayBuffer.isView(v)).map((v) => v.buffer);\n					post({\n						id,\n						type: \"done\",\n						idx\n					}, buffers);\n				}\n			} catch (err) {\n				post({\n					id,\n					type: \"error\",\n					aborted: err instanceof ScanAbortedError,\n					error: err instanceof Error ? err.message : String(err)\n				});\n			} finally {\n				jobs.delete(id);\n			}\n		})();\n	});\n})();\n";
	var blob = typeof self !== "undefined" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", jsContent], { type: "text/javascript;charset=utf-8" });
	function WorkerWrapper(options) {
		let objURL;
		try {
			objURL = blob && (self.URL || self.webkitURL).createObjectURL(blob);
			if (!objURL) throw "";
			const worker = new Worker(objURL, { name: options?.name });
			worker.addEventListener("error", () => {
				(self.URL || self.webkitURL).revokeObjectURL(objURL);
			});
			return worker;
		} catch (e) {
			return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(jsContent), { name: options?.name });
		}
	}
	var JsonKind = function(JsonKind) {
		JsonKind[JsonKind["Object"] = 0] = "Object";
		JsonKind[JsonKind["Array"] = 1] = "Array";
		JsonKind[JsonKind["String"] = 2] = "String";
		JsonKind[JsonKind["Number"] = 3] = "Number";
		JsonKind[JsonKind["Literal"] = 4] = "Literal";
		return JsonKind;
	}({});
	var NO_KEY = 0xffffffff;
	var JsonIndexError = class extends Error {
		offset;
		constructor(message, offset) {
			super(`${message}(偏移 ${offset})`);
			this.offset = offset;
		}
	};
	var isWs = (c) => c === 32 || c === 9 || c === 10 || c === 13;
	var isDigit = (c) => c >= 48 && c <= 57;
	function scanString(text, i, n) {
		let j = i + 1;
		while (j < n) {
			const c = text.charCodeAt(j);
			if (c === 92) j += 2;
			else if (c === 34) return j + 1;
			else j++;
		}
		throw new JsonIndexError("字符串未闭合", i);
	}
	function scanNumber(text, i, n) {
		let j = i;
		if (text.charCodeAt(j) === 45) j++;
		let digits = 0;
		while (j < n && isDigit(text.charCodeAt(j))) {
			j++;
			digits++;
		}
		if (!digits) throw new JsonIndexError("数字格式错误", i);
		if (j < n && text.charCodeAt(j) === 46) {
			j++;
			while (j < n && isDigit(text.charCodeAt(j))) j++;
		}
		if (j < n && (text.charCodeAt(j) === 101 || text.charCodeAt(j) === 69)) {
			j++;
			if (j < n && (text.charCodeAt(j) === 43 || text.charCodeAt(j) === 45)) j++;
			let e = 0;
			while (j < n && isDigit(text.charCodeAt(j))) {
				j++;
				e++;
			}
			if (!e) throw new JsonIndexError("数字格式错误", i);
		}
		return j;
	}
	async function buildJsonIndex(text, o = {}) {
		const n = text.length;
		const starts = [];
		const ends = [];
		const parents = [];
		const keys = [];
		const ords = [];
		const kinds = [];
		const firstChild = [];
		const nextSibling = [];
		const keyStarts = [];
		const keyEnds = [];
		const stack = [];
		const chunk = o.chunk ?? 1e6;
		let nextYield = chunk;
		function push(start, end, parent, key, ord, kind) {
			const id = starts.length;
			starts.push(start);
			ends.push(end);
			parents.push(parent ? parent.node : -1);
			keys.push(key);
			ords.push(ord);
			kinds.push(kind);
			firstChild.push(-1);
			nextSibling.push(-1);
			if (parent) {
				if (parent.lastChild === -1) firstChild[parent.node] = id;
				else nextSibling[parent.lastChild] = id;
				parent.lastChild = id;
			}
			return id;
		}
		function parseValue(i, parent, key, ord) {
			const c = text.charCodeAt(i);
			if (c === 123 || c === 91) {
				const node = push(i, i + 1, parent, key, ord, c === 123 ? 0 : 1);
				stack.push({
					node,
					isObject: c === 123,
					pendingValue: false,
					pendingKey: NO_KEY,
					childCount: 0,
					lastChild: -1,
					allowComma: false
				});
				return i + 1;
			}
			let end;
			let kind;
			if (c === 34) {
				end = scanString(text, i, n);
				kind = 2;
			} else if (c === 45 || isDigit(c)) {
				end = scanNumber(text, i, n);
				kind = 3;
			} else if (text.startsWith("true", i) || text.startsWith("null", i)) {
				end = i + 4;
				kind = 4;
			} else if (text.startsWith("false", i)) {
				end = i + 5;
				kind = 4;
			} else throw new JsonIndexError("非法字符", i);
			push(i, end, parent, key, ord, kind);
			return end;
		}
		let i = 0;
		while (i < n) {
			if (i >= nextYield) {
				if (o.signal?.aborted) throw new ScanAbortedError();
				o.onProgress?.(i, n);
				await yieldToMain();
				nextYield = i + chunk;
			}
			while (i < n && isWs(text.charCodeAt(i))) i++;
			if (i >= n) break;
			const top = stack[stack.length - 1];
			if (!top) {
				i = parseValue(i, null, NO_KEY, 0);
				if (stack.length) continue;
				while (i < n && isWs(text.charCodeAt(i))) i++;
				if (i < n) throw new JsonIndexError("根值之后有多余内容", i);
				break;
			}
			const c = text.charCodeAt(i);
			if (c === (top.isObject ? 125 : 93)) {
				if (top.isObject && top.pendingValue) throw new JsonIndexError("对象成员缺少值", i);
				if (top.childCount > 0 && !top.allowComma) throw new JsonIndexError("末尾多余逗号", i);
				ends[top.node] = i + 1;
				stack.pop();
				i++;
				continue;
			}
			if (c === 44) {
				if (!top.allowComma) throw new JsonIndexError("逗号位置错误", i);
				i++;
				top.allowComma = false;
				continue;
			}
			if (top.isObject) {
				if (top.pendingValue) {
					i = parseValue(i, top, top.pendingKey, top.childCount);
					top.childCount++;
					top.pendingValue = false;
					top.allowComma = true;
				} else {
					if (c !== 34) throw new JsonIndexError("对象键必须是字符串", i);
					const keyStart = i;
					let j = scanString(text, i, n);
					while (j < n && isWs(text.charCodeAt(j))) j++;
					if (text.charCodeAt(j) !== 58) throw new JsonIndexError("对象键之后缺少冒号", j);
					top.pendingKey = keyStart;
					top.pendingValue = true;
					keyStarts.push(keyStart);
					keyEnds.push(j);
					i = j + 1;
				}
			} else {
				i = parseValue(i, top, NO_KEY, top.childCount);
				top.childCount++;
				top.allowComma = true;
			}
		}
		if (stack.length) throw new JsonIndexError("容器未闭合", starts[stack[stack.length - 1].node]);
		if (!starts.length) throw new JsonIndexError("内容为空", 0);
		o.onProgress?.(n, n);
		return {
			count: starts.length,
			starts: Uint32Array.from(starts),
			ends: Uint32Array.from(ends),
			parents: Int32Array.from(parents),
			keys: Uint32Array.from(keys),
			ords: Uint32Array.from(ords),
			kinds: Uint8Array.from(kinds),
			firstChild: Int32Array.from(firstChild),
			nextSibling: Int32Array.from(nextSibling),
			keyStarts: Uint32Array.from(keyStarts),
			keyEnds: Uint32Array.from(keyEnds)
		};
	}
	function isInKey(idx, offset) {
		const k = floorIndex(idx.keyStarts, offset);
		return k !== -1 && offset < idx.keyEnds[k];
	}
	function nodeAt(idx, offset) {
		let k = floorIndex(idx.starts, offset);
		while (k !== -1 && offset >= idx.ends[k]) k = idx.parents[k];
		return k;
	}
	function makeScopeFilter(idx) {
		return (offset, _length, scope) => {
			if (scope === "all") return true;
			const inKey = isInKey(idx, offset);
			return scope === "key" ? inKey : !inKey && nodeAt(idx, offset) !== -1;
		};
	}
	function keyText(idx, text, node) {
		const k = idx.keys[node];
		if (k === 0xffffffff) return "";
		const end = scanString(text, k, text.length);
		const raw = text.slice(k, end);
		return raw.includes("\\") ? JSON.parse(raw) : raw.slice(1, -1);
	}
	var IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
	function pathOf(idx, text, node) {
		const segs = [];
		for (let i = node; i >= 0 && idx.parents[i] !== -1; i = idx.parents[i]) {
			const p = idx.parents[i];
			if (idx.kinds[p] === 1) segs.unshift(`[${idx.ords[i]}]`);
			else {
				const key = keyText(idx, text, i);
				segs.unshift(IDENT_RE.test(key) ? `.${key}` : `[${JSON.stringify(key)}]`);
			}
		}
		return `$${segs.join("")}`;
	}
	function childCount(idx, node) {
		let c = 0;
		for (let k = idx.firstChild[node]; k !== -1; k = idx.nextSibling[k]) c++;
		return c;
	}
	function childrenRange(idx, node, from, to) {
		const out = [];
		let k = idx.firstChild[node];
		for (let i = 0; k !== -1 && i < to; i++, k = idx.nextSibling[k]) if (i >= from) out.push(k);
		return out;
	}
	var WorkerUnavailableError = class extends Error {
		constructor() {
			super("worker unavailable");
			this.name = "WorkerUnavailableError";
		}
	};
	var worker;
	var seq = 0;
	var pending = new Map();
	function failAll(e) {
		for (const p of pending.values()) p.reject(e);
		pending.clear();
	}
	function getWorker() {
		if (worker !== void 0) return worker;
		try {
			const w = new WorkerWrapper();
			w.onmessage = (e) => {
				const m = e.data;
				const p = pending.get(m.id);
				if (!p) return;
				if (m.type === "progress") {
					p.onProgress?.(m.p ?? 0);
					return;
				}
				pending.delete(m.id);
				if (m.type === "done") p.resolve({
					offsets: m.offsets,
					lens: m.lens,
					idx: m.idx
				});
				else p.reject(m.aborted ? new ScanAbortedError() : new Error(m.error ?? "worker error"));
			};
			w.onerror = (ev) => {
				ev.preventDefault();
				w.terminate();
				worker = null;
				failAll(new WorkerUnavailableError());
			};
			worker = w;
		} catch {
			worker = null;
		}
		return worker;
	}
	function call(type, payload, onProgress) {
		const w = getWorker();
		const id = ++seq;
		if (!w) return {
			id,
			promise: Promise.reject(new WorkerUnavailableError())
		};
		return {
			id,
			promise: new Promise((resolve, reject) => {
				pending.set(id, {
					resolve,
					reject,
					onProgress
				});
				w.postMessage({
					id,
					type,
					...payload
				});
			})
		};
	}
	function abort(id) {
		if (worker) worker.postMessage({
			id,
			type: "abort"
		});
	}
	async function scanAnywhere(text, query, o = {}) {
		const progress = (p) => o.onProgress?.(p * text.length, text.length);
		if (!o.accept) try {
			const { id, promise } = call("scan", {
				text,
				query,
				ignoreCase: o.ignoreCase,
				regex: o.regex,
				word: o.word,
				maxHits: o.maxHits
			}, progress);
			o.signal?.addEventListener("abort", () => abort(id), { once: true });
			const r = await promise;
			return {
				offsets: r.offsets ?? [],
				lens: r.lens ?? []
			};
		} catch (e) {
			if (e instanceof ScanAbortedError) throw e;
		}
		return scanText(text, query, o);
	}
	async function buildIndexAnywhere(text, o = {}) {
		const progress = (p) => o.onProgress?.(p * text.length, text.length);
		try {
			const { id, promise } = call("index", { text }, progress);
			o.signal?.addEventListener("abort", () => abort(id), { once: true });
			const r = await promise;
			if (r.idx) return r.idx;
			throw new WorkerUnavailableError();
		} catch (e) {
			if (e instanceof ScanAbortedError) throw e;
			if (e instanceof WorkerUnavailableError) return buildJsonIndex(text, o);
			throw e;
		}
	}
	var searchDemand = ref(0);
	var pendingQuery = null;
	function requestBodySearch(query) {
		if (query != null) pendingQuery = query;
		searchDemand.value++;
	}
	function useBodySearch(body, resetKey, scopeFilter, available) {
		const s = reactive({
			open: false,
			query: "",
			ignoreCase: false,
			regex: false,
			word: false,
			scope: "all",
			offsets: [],
			lens: [],
			scanning: false,
			progress: 0,
			elapsedMs: 0,
			active: -1,
			error: "",
			reachedMax: false,
			showList: true
		});
		let controller = null;
		let timer;
		let gen = 0;
		const total = computed(() => s.offsets.length);
		const activeOffset = computed(() => s.active >= 0 && s.active < s.offsets.length ? s.offsets[s.active] : null);
		const canScope = computed(() => scopeFilter.value != null);
		function stop() {
			controller?.abort();
			controller = null;
		}
		async function run() {
			clearTimeout(timer);
			stop();
			const myGen = ++gen;
			s.offsets = [];
			s.lens = [];
			s.active = -1;
			s.error = "";
			s.reachedMax = false;
			const text = body.value;
			const q = s.query;
			if (!text || !q) {
				s.scanning = false;
				s.progress = 0;
				return;
			}
			if (s.scope !== "all" && !canScope.value) s.scope = "all";
			const filter = scopeFilter.value;
			const accept = s.scope !== "all" && filter ? (off, len) => filter(off, len, s.scope) : void 0;
			controller = new AbortController();
			const t0 = performance.now();
			s.scanning = true;
			s.progress = 0;
			try {
				const r = await scanAnywhere(text, q, {
					ignoreCase: s.ignoreCase,
					regex: s.regex,
					word: s.word,
					maxHits: MAX_HITS,
					signal: controller.signal,
					accept,
					onProgress: (done, tot) => {
						if (myGen === gen) s.progress = tot ? done / tot : 1;
					}
				});
				if (myGen !== gen) return;
				s.offsets = r.offsets;
				s.lens = r.lens;
				s.reachedMax = r.offsets.length >= MAX_HITS;
				s.active = r.offsets.length ? 0 : -1;
			} catch (e) {
				if (e instanceof ScanAbortedError) return;
				if (myGen === gen) s.error = e instanceof Error ? e.message : String(e);
			} finally {
				if (myGen === gen) {
					s.scanning = false;
					s.progress = 1;
					s.elapsedMs = Math.round(performance.now() - t0);
				}
			}
		}
		function schedule() {
			clearTimeout(timer);
			timer = setTimeout(run, 200);
		}
		function next() {
			if (!total.value) return;
			s.active = (s.active + 1) % total.value;
		}
		function prev() {
			if (!total.value) return;
			s.active = (s.active - 1 + total.value) % total.value;
		}
		function open() {
			s.open = true;
		}
		function close() {
			s.open = false;
			stop();
			++gen;
			clearTimeout(timer);
			s.scanning = false;
			s.offsets = [];
			s.lens = [];
			s.active = -1;
			s.error = "";
		}
		watch(() => [
			s.query,
			s.ignoreCase,
			s.regex,
			s.word,
			s.scope
		], schedule);
		watch(resetKey, () => {
			stop();
			++gen;
			clearTimeout(timer);
			s.offsets = [];
			s.lens = [];
			s.active = -1;
			s.scanning = false;
			s.progress = 0;
			s.error = "";
			s.reachedMax = false;
			s.elapsedMs = 0;
			if (s.open && s.query) schedule();
		});
		watch(body, () => {
			if (s.open && s.query) schedule();
		});
		watch(searchDemand, () => {
			const q = pendingQuery;
			pendingQuery = null;
			if (q != null) {
				const changed = s.query !== q;
				s.query = q;
				s.ignoreCase = true;
				s.open = true;
				if (!changed) schedule();
				return;
			}
			if (available.value) s.open = true;
		});
		onBeforeUnmount(() => {
			stop();
			clearTimeout(timer);
		});
		return {
			s,
			total,
			activeOffset,
			canScope,
			run,
			next,
			prev,
			open,
			close
		};
	}
	var _hoisted_1$9 = {
		key: 0,
		class: "py-8 text-center text-sp-faint"
	};
	var _hoisted_2$9 = { class: "w-[7ch] shrink-0 pr-2 text-right text-sp-ghost select-none" };
	var _hoisted_3$8 = {
		class: "min-w-0 overflow-hidden whitespace-pre",
		style: { "tab-size": "2" }
	};
	var _hoisted_4$8 = {
		"aria-hidden": "true",
		class: "pointer-events-none absolute top-0 left-0 w-0 overflow-hidden opacity-0"
	};
	var MIN_LINE_H$1 = 18;
	var OVERSCAN$3 = 8;
	var GUTTER = 7;
	var HIT = "rounded-[2px] bg-sp-warn/35 text-sp-fg";
	var HIT_ACTIVE = "rounded-[2px] bg-sp-accent-solid text-sp-on-accent";
	var RawView_default = defineComponent({
		name: "RawView",
		__name: "RawView",
		props: {
			text: {},
			hits: {},
			lens: {},
			active: {}
		},
		setup(__props) {
			const props = __props;
			const scroller = ref(null);
			const meter = ref(null);
			const scrollTop = ref(0);
			const viewH = ref(400);
			const charsPerLine = ref(160);
			const lineH = ref(MIN_LINE_H$1);
			let resizeOb = null;
			let measureTimer;
			function measure() {
				const el = scroller.value;
				const m = meter.value;
				if (!el || !m) return;
				const charW = m.getBoundingClientRect().width / 100 || 7.2;
				const usable = el.clientWidth - GUTTER * charW - 24;
				charsPerLine.value = Math.max(20, Math.floor(usable / charW) - 2);
				viewH.value = el.clientHeight || 400;
				const probe = document.createElement("span");
				probe.textContent = "Mg中文";
				probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;font:inherit;line-height:normal;";
				el.appendChild(probe);
				const measured = probe.getBoundingClientRect().height;
				probe.remove();
				lineH.value = Math.max(MIN_LINE_H$1, Math.ceil(measured || MIN_LINE_H$1));
			}
			let rafPending = false;
			function onScroll(e) {
				if (rafPending) return;
				rafPending = true;
				requestAnimationFrame(() => {
					rafPending = false;
					scrollTop.value = e.target.scrollTop;
				});
			}
			onMounted(() => {
				measure();
				resizeOb = new ResizeObserver(() => {
					clearTimeout(measureTimer);
					measureTimer = setTimeout(measure, 150);
				});
				if (scroller.value) resizeOb.observe(scroller.value);
			});
			onBeforeUnmount(() => {
				resizeOb?.disconnect();
				clearTimeout(measureTimer);
			});
			const lines = computed(() => buildVisualLines(props.text, charsPerLine.value));
			const total = computed(() => lines.value.length - 1);
			const first = computed(() => Math.max(0, Math.floor(scrollTop.value / lineH.value) - OVERSCAN$3));
			const last = computed(() => Math.min(total.value, Math.ceil((scrollTop.value + viewH.value) / lineH.value) + OVERSCAN$3));
			function segments(start, end) {
				const segs = [];
				const { hits, lens, text } = props;
				if (!hits.length || end <= start) {
					if (end > start) segs.push({
						t: text.slice(start, end),
						k: -1
					});
					return segs;
				}
				let k = lowerBound(hits, start);
				if (k > 0) k--;
				let cur = start;
				for (; k < hits.length && hits[k] < end; k++) {
					const h = hits[k];
					const he = h + (lens[k] ?? 0);
					if (he <= start) continue;
					const hs = Math.max(h, start);
					const heClamped = Math.min(he, end);
					if (hs > cur) segs.push({
						t: text.slice(cur, hs),
						k: -1
					});
					segs.push({
						t: text.slice(hs, heClamped),
						k
					});
					cur = heClamped;
				}
				if (cur < end) segs.push({
					t: text.slice(cur, end),
					k: -1
				});
				return segs;
			}
			const rows = computed(() => {
				const ls = lines.value;
				const out = [];
				for (let i = first.value; i < last.value; i++) {
					const start = ls[i];
					let end = ls[i + 1];
					if (end > start && props.text.charCodeAt(end - 1) === 10) {
						end--;
						if (end > start && props.text.charCodeAt(end - 1) === 13) end--;
					}
					out.push({
						n: i,
						segs: segments(start, end)
					});
				}
				return out;
			});
			watch(() => props.text, async () => {
				await nextTick();
				scroller.value?.scrollTo({ top: 0 });
			});
			watch(() => [
				props.active,
				props.hits,
				props.text
			], async () => {
				if (props.active < 0 || props.active >= props.hits.length) return;
				await nextTick();
				const el = scroller.value;
				if (!el) return;
				const ln = floorIndex(lines.value, props.hits[props.active]);
				if (ln < 0) return;
				const top = ln * lineH.value;
				if (top < el.scrollTop || top + lineH.value > el.scrollTop + el.clientHeight) el.scrollTo({ top: Math.max(0, top - el.clientHeight / 2) });
			}, { immediate: true });
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "scroller",
					ref: scroller,
					class: "sp-scroll relative min-h-0 flex-1 overflow-auto px-3 font-mono text-xs text-sp-body",
					onScrollPassive: onScroll
				}, [!__props.text ? (openBlock(), createElementBlock("div", _hoisted_1$9, "(空响应体)")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					createBaseVNode("div", { style: normalizeStyle({ height: `${first.value * lineH.value}px` }) }, null, 4),
					(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (r) => {
						return openBlock(), createElementBlock("div", {
							key: r.n,
							class: "flex items-start overflow-hidden",
							style: normalizeStyle({
								height: `${lineH.value}px`,
								lineHeight: `${lineH.value}px`
							})
						}, [createBaseVNode("span", _hoisted_2$9, toDisplayString(r.n + 1), 1), createBaseVNode("span", _hoisted_3$8, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.segs, (sg, j) => {
							return openBlock(), createElementBlock(Fragment, { key: j }, [sg.k >= 0 ? (openBlock(), createElementBlock("mark", {
								key: 0,
								class: normalizeClass(sg.k === __props.active ? HIT_ACTIVE : HIT)
							}, toDisplayString(sg.t), 3)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(sg.t), 1)], 64))], 64);
						}), 128))])], 4);
					}), 128)),
					createBaseVNode("div", { style: normalizeStyle({ height: `${Math.max(0, total.value - last.value) * lineH.value}px` }) }, null, 4)
				], 64)), createBaseVNode("span", _hoisted_4$8, [createBaseVNode("span", {
					ref_key: "meter",
					ref: meter,
					class: "whitespace-nowrap"
				}, toDisplayString("x".repeat(100)), 513)])], 544);
			};
		}
	});
	var _hoisted_1$8 = {
		key: 0,
		class: "py-8 text-center text-sp-faint"
	};
	var _hoisted_2$8 = { class: "mr-3 shrink-0 text-sp-ghost select-none" };
	var _hoisted_3$7 = { class: "shrink-0 text-sp-body" };
	var _hoisted_4$7 = { class: "ml-3 min-w-0 overflow-hidden text-sp-muted" };
	var LINE = 16;
	var MIN_LINE_H = 18;
	var OVERSCAN$2 = 8;
	var HexView_default = defineComponent({
		name: "HexView",
		__name: "HexView",
		props: { bytes: {} },
		setup(__props) {
			const props = __props;
			const scroller = ref(null);
			const scrollTop = ref(0);
			const viewH = ref(400);
			const lineH = ref(MIN_LINE_H);
			let resizeOb = null;
			let measureTimer;
			function measure() {
				const el = scroller.value;
				if (!el) return;
				viewH.value = el.clientHeight || 400;
				const probe = document.createElement("span");
				probe.textContent = "00 中文";
				probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;font:inherit;line-height:normal;";
				el.appendChild(probe);
				const measured = probe.getBoundingClientRect().height;
				probe.remove();
				lineH.value = Math.max(MIN_LINE_H, Math.ceil(measured || MIN_LINE_H));
			}
			let rafPending = false;
			function onScroll(e) {
				if (rafPending) return;
				rafPending = true;
				requestAnimationFrame(() => {
					rafPending = false;
					scrollTop.value = e.target.scrollTop;
				});
			}
			onMounted(() => {
				measure();
				resizeOb = new ResizeObserver(() => {
					clearTimeout(measureTimer);
					measureTimer = setTimeout(measure, 150);
				});
				if (scroller.value) resizeOb.observe(scroller.value);
			});
			onBeforeUnmount(() => {
				resizeOb?.disconnect();
				clearTimeout(measureTimer);
			});
			const total = computed(() => Math.ceil(props.bytes.length / LINE));
			const first = computed(() => Math.max(0, Math.floor(scrollTop.value / lineH.value) - OVERSCAN$2));
			const last = computed(() => Math.min(total.value, Math.ceil((scrollTop.value + viewH.value) / lineH.value) + OVERSCAN$2));
			const rows = computed(() => {
				const out = [];
				for (let i = first.value; i < last.value; i++) out.push(i);
				return out;
			});
			function offsetText(i) {
				return (i * LINE).toString(16).padStart(8, "0");
			}
			function hexText(i) {
				const start = i * LINE;
				const end = Math.min(start + LINE, props.bytes.length);
				let out = "";
				for (let k = 0; k < LINE; k++) {
					const idx = start + k;
					out += (idx < end ? props.bytes[idx].toString(16).padStart(2, "0") : "  ") + (k === 7 ? "  " : " ");
				}
				return out;
			}
			function asciiText(i) {
				const start = i * LINE;
				const end = Math.min(start + LINE, props.bytes.length);
				let out = "";
				for (let k = start; k < end; k++) out += printableAscii(props.bytes[k]);
				return out;
			}
			watch(() => props.bytes, async () => {
				await nextTick();
				scroller.value?.scrollTo({ top: 0 });
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "scroller",
					ref: scroller,
					class: "sp-scroll min-h-0 flex-1 overflow-auto px-4 py-2 font-mono text-xs text-sp-body",
					onScrollPassive: onScroll
				}, [!__props.bytes.length ? (openBlock(), createElementBlock("div", _hoisted_1$8, "(空响应体)")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					createBaseVNode("div", { style: normalizeStyle({ height: `${first.value * lineH.value}px` }) }, null, 4),
					(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (i) => {
						return openBlock(), createElementBlock("div", {
							key: i,
							class: "flex whitespace-pre",
							style: normalizeStyle({
								height: `${lineH.value}px`,
								lineHeight: `${lineH.value}px`
							})
						}, [
							createBaseVNode("span", _hoisted_2$8, toDisplayString(offsetText(i)), 1),
							createBaseVNode("span", _hoisted_3$7, toDisplayString(hexText(i)), 1),
							createBaseVNode("span", _hoisted_4$7, toDisplayString(asciiText(i)), 1)
						], 4);
					}), 128)),
					createBaseVNode("div", { style: normalizeStyle({ height: `${Math.max(0, total.value - last.value) * lineH.value}px` }) }, null, 4)
				], 64))], 544);
			};
		}
	});
	var MAX_FEATURES = 5e4;
	var MAX_DICT = 2e4;
	var MAX_COORDS = 64;
	var MAX_GEOM_VALUES = 1e6;
	function zigzag(n) {
		return n >>> 1 ^ -(n & 1);
	}
	function readPackedU32(bytes, limit) {
		const r = new ByteReader(bytes);
		const out = [];
		while (!r.done && out.length < limit) out.push(r.readVarintNumber());
		return out;
	}
	function readValue(bytes) {
		const r = new ByteReader(bytes);
		if (r.done) return "";
		const tag = r.readVarintNumber();
		const no = Math.floor(tag / 8);
		const wire = tag % 8;
		if (wire === 0) {
			const n = r.readVarintBig();
			if (no === 7) return n !== 0n;
			if (no === 6) return Number(n >> 1n ^ -(n & 1n));
			if (no === 4) return Number(BigInt.asIntN(64, n));
			return Number(n);
		}
		if (wire === 2) {
			const len = r.readVarintNumber();
			const b = r.readBytes(len);
			return no === 1 ? decodeUtf8Strict(b) ?? "" : "";
		}
		if (wire === 5) {
			const b = r.readBytes(4);
			const ab = new ArrayBuffer(4);
			new Uint8Array(ab).set(b);
			return new DataView(ab).getFloat32(0, true);
		}
		if (wire === 1) {
			const b = r.readBytes(8);
			const ab = new ArrayBuffer(8);
			new Uint8Array(ab).set(b);
			return new DataView(ab).getFloat64(0, true);
		}
		return "";
	}
	function decodeGeometry(geom) {
		let x = 0;
		let y = 0;
		let i = 0;
		let pointCount = 0;
		let parts = 0;
		let bbox = null;
		const coords = [];
		const addPoint = () => {
			pointCount++;
			if (bbox === null) bbox = [
				x,
				y,
				x,
				y
			];
			else {
				if (x < bbox[0]) bbox[0] = x;
				if (y < bbox[1]) bbox[1] = y;
				if (x > bbox[2]) bbox[2] = x;
				if (y > bbox[3]) bbox[3] = y;
			}
			if (coords.length < MAX_COORDS) coords.push(x, y);
		};
		while (i < geom.length) {
			const cmd = geom[i++];
			const id = cmd & 7;
			const count = cmd >>> 3;
			if (id === 7) continue;
			if (id !== 1 && id !== 2) break;
			if (count < 0 || count > MAX_GEOM_VALUES / 2) break;
			if (id === 1) parts++;
			for (let k = 0; k < count; k++) {
				if (i + 1 >= geom.length) return {
					coords,
					pointCount,
					parts,
					bbox
				};
				x += zigzag(geom[i++]);
				y += zigzag(geom[i++]);
				addPoint();
			}
		}
		return {
			coords,
			pointCount,
			parts,
			bbox
		};
	}
	function readFeature(bytes, keys, values) {
		const r = new ByteReader(bytes);
		let id = null;
		let type = 0;
		let tags = [];
		let geom = [];
		while (!r.done) {
			const tag = r.readVarintNumber();
			const no = Math.floor(tag / 8);
			const wire = tag % 8;
			if (wire === 0) {
				const n = r.readVarintNumber();
				if (no === 1) id = n;
				else if (no === 3) type = n === 1 || n === 2 || n === 3 ? n : 0;
				else if (no === 2 && tags.length < MAX_GEOM_VALUES) tags.push(n);
				else if (no === 4 && geom.length < MAX_GEOM_VALUES) geom.push(n);
			} else if (wire === 2) {
				const len = r.readVarintNumber();
				const b = r.readBytes(len);
				if (no === 2) tags = readPackedU32(b, MAX_GEOM_VALUES);
				else if (no === 4) geom = readPackedU32(b, MAX_GEOM_VALUES);
			} else break;
		}
		const pairs = [];
		for (let i = 0; i + 1 < tags.length; i += 2) {
			const k = keys[tags[i]];
			const v = values[tags[i + 1]];
			if (k === void 0) continue;
			pairs.push({
				key: k,
				value: v ?? ""
			});
		}
		const g = decodeGeometry(geom);
		return {
			id,
			type,
			tags: pairs,
			...g
		};
	}
	function readLayer(bytes) {
		const r = new ByteReader(bytes);
		let name = "";
		let version = 0;
		let hasVersion = false;
		let extent = 4096;
		let truncated = false;
		const keys = [];
		const values = [];
		const rawFeatures = [];
		let bbox = null;
		const typeCounts = [
			0,
			0,
			0,
			0
		];
		try {
			while (!r.done) {
				const tag = r.readVarintNumber();
				const no = Math.floor(tag / 8);
				const wire = tag % 8;
				if (wire === 0) {
					const n = r.readVarintNumber();
					if (no === 15) {
						version = n;
						hasVersion = true;
					} else if (no === 5) extent = n || 4096;
				} else if (wire === 2) {
					const len = r.readVarintNumber();
					const b = r.readBytes(len);
					if (no === 1) name = decodeUtf8Strict(b) ?? "";
					else if (no === 2) {
						if (rawFeatures.length < MAX_FEATURES) rawFeatures.push(b);
						else truncated = true;
					} else if (no === 3 && keys.length < MAX_DICT) {
						const k = decodeUtf8Strict(b);
						if (k != null) keys.push(k);
					} else if (no === 4 && values.length < MAX_DICT) values.push(readValue(b));
				} else return null;
			}
		} catch {
			return null;
		}
		if (!name || !hasVersion || version !== 1 && version !== 2) return null;
		const features = [];
		for (const fb of rawFeatures) {
			let f;
			try {
				f = readFeature(fb, keys, values);
			} catch {
				continue;
			}
			features.push(f);
			typeCounts[f.type]++;
			const fb2 = f.bbox;
			if (fb2) {
				if (bbox === null) bbox = [
					fb2[0],
					fb2[1],
					fb2[2],
					fb2[3]
				];
				else {
					if (fb2[0] < bbox[0]) bbox[0] = fb2[0];
					if (fb2[1] < bbox[1]) bbox[1] = fb2[1];
					if (fb2[2] > bbox[2]) bbox[2] = fb2[2];
					if (fb2[3] > bbox[3]) bbox[3] = fb2[3];
				}
			}
		}
		return {
			name,
			version,
			extent,
			keys,
			values,
			features,
			truncated,
			bbox,
			typeCounts,
			size: bytes.length
		};
	}
	function decodeMvtTile(bytes) {
		if (bytes.length < 2) return null;
		const t0 = typeof performance !== "undefined" ? performance.now() : 0;
		const r = new ByteReader(bytes);
		const layers = [];
		try {
			while (!r.done) {
				const tag = r.readVarintNumber();
				const no = Math.floor(tag / 8);
				const wire = tag % 8;
				if (wire === 2) {
					const len = r.readVarintNumber();
					const b = r.readBytes(len);
					if (no === 3) {
						const layer = readLayer(b);
						if (!layer) return null;
						layers.push(layer);
					}
				} else if (wire === 0) r.readVarintNumber();
				else if (wire === 5) r.skip(4);
				else if (wire === 1) r.skip(8);
				else return null;
			}
		} catch {
			return null;
		}
		if (!layers.length) return null;
		const t1 = typeof performance !== "undefined" ? performance.now() : 0;
		return {
			layers,
			size: bytes.length,
			ms: Math.round((t1 - t0) * 10) / 10
		};
	}
	var MAX_FIELDS = 2e5;
	var MAX_DEPTH = 8;
	var PACKED_PREVIEW = 64;
	function varintOf(r) {
		return r.readVarintBig().toString();
	}
	function readFixed(r, n) {
		return r.readBytes(n);
	}
	function toFloat32(bytes) {
		const ab = new ArrayBuffer(4);
		new Uint8Array(ab).set(bytes);
		return new DataView(ab).getFloat32(0, true);
	}
	function toFloat64(bytes) {
		const ab = new ArrayBuffer(8);
		new Uint8Array(ab).set(bytes);
		return new DataView(ab).getFloat64(0, true);
	}
	function tryPacked(bytes) {
		if (bytes.length < 2) return null;
		const r = new ByteReader(bytes);
		const out = [];
		try {
			while (!r.done) {
				out.push(r.readVarintBig().toString());
				if (out.length > PACKED_PREVIEW) return null;
			}
		} catch {
			return null;
		}
		return out.length >= 2 ? out : null;
	}
	function tryNested(bytes, depth) {
		if (depth >= MAX_DEPTH || bytes.length === 0) return null;
		try {
			const r = decodeFields(bytes, depth + 1);
			return r.fields.length ? r.fields : null;
		} catch {
			return null;
		}
	}
	function guessPayload(bytes, depth) {
		if (bytes.length === 0) return {
			kind: "text",
			text: ""
		};
		const text = decodeUtf8Strict(bytes);
		if (text !== null && isReadableText(text)) return {
			kind: "text",
			text
		};
		const nested = tryNested(bytes, depth);
		if (nested) return {
			kind: "msg",
			msg: nested
		};
		const packed = tryPacked(bytes);
		if (packed) return {
			kind: "packed",
			packed
		};
		return {
			kind: "raw",
			hex: toHexPreview(bytes)
		};
	}
	function decodeFields(buf, depth) {
		const r = new ByteReader(buf);
		const fields = [];
		let truncated = false;
		while (!r.done) {
			if (fields.length >= MAX_FIELDS) {
				truncated = true;
				break;
			}
			const tag = r.readVarintNumber();
			const no = Math.floor(tag / 8);
			const wire = tag % 8;
			if (no <= 0) throw new RangeError(`字段号非法:${no}`);
			if (wire === 0) fields.push({
				no,
				wire,
				kind: "varint",
				num: varintOf(r)
			});
			else if (wire === 1) {
				const raw = readFixed(r, 8);
				fields.push({
					no,
					wire,
					kind: "fixed64",
					size: 8,
					asDouble: toFloat64(raw),
					hex: toHexPreview(raw)
				});
			} else if (wire === 2) {
				const len = r.readVarintNumber();
				const guess = guessPayload(r.readBytes(len), depth);
				const field = {
					no,
					wire,
					kind: "bytes",
					size: len
				};
				if (guess.kind === "text") field.text = guess.text;
				else if (guess.kind === "msg") field.msg = guess.msg;
				else if (guess.kind === "packed") field.packed = guess.packed;
				else field.hex = guess.hex;
				fields.push(field);
			} else if (wire === 5) {
				const raw = readFixed(r, 4);
				fields.push({
					no,
					wire,
					kind: "fixed32",
					size: 4,
					asFloat: toFloat32(raw),
					hex: toHexPreview(raw)
				});
			} else throw new RangeError(`不支持的 wire type:${wire}`);
		}
		return {
			fields,
			truncated
		};
	}
	function decodeProtobufWire(bytes) {
		try {
			return decodeFields(bytes, 0);
		} catch (e) {
			return {
				fields: [],
				error: e instanceof Error ? e.message : String(e),
				truncated: false
			};
		}
	}
	var _hoisted_1$7 = { class: "flex h-full min-h-0 flex-col" };
	var _hoisted_2$7 = { class: "flex min-h-9 shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-sp-border px-3 py-1.5 font-mono text-[10px] text-sp-faint" };
	var _hoisted_3$6 = { class: "whitespace-nowrap" };
	var _hoisted_4$6 = { class: "whitespace-nowrap" };
	var _hoisted_5$6 = { class: "whitespace-nowrap" };
	var _hoisted_6$6 = { class: "whitespace-nowrap" };
	var _hoisted_7$6 = { class: "flex min-h-0 flex-1" };
	var _hoisted_8$5 = { class: "sp-scroll w-[clamp(120px,18%,176px)] shrink-0 overflow-auto border-r border-sp-line py-1" };
	var _hoisted_9$4 = ["onClick"];
	var _hoisted_10$4 = ["title"];
	var _hoisted_11$4 = { class: "mt-0.5 flex gap-2 font-mono text-[10px] text-sp-faint" };
	var _hoisted_12$4 = { class: "flex min-w-0 flex-1 flex-col" };
	var _hoisted_13$4 = { class: "shrink-0 border-b border-sp-line px-3 py-2" };
	var _hoisted_14$4 = { class: "flex flex-wrap items-center gap-x-2 gap-y-1" };
	var _hoisted_15$3 = ["title"];
	var _hoisted_16$3 = { class: "shrink-0 rounded bg-sp-input px-1.5 py-0.5 font-mono text-[10px] text-sp-muted" };
	var _hoisted_17$3 = { class: "shrink-0 rounded bg-sp-input px-1.5 py-0.5 font-mono text-[10px] text-sp-muted" };
	var _hoisted_18$2 = {
		key: 0,
		class: "shrink-0 rounded bg-sp-warn/15 px-1.5 py-0.5 text-[10px] text-sp-warn"
	};
	var _hoisted_19$1 = { class: "mt-1 truncate font-mono text-[10px] text-sp-faint" };
	var _hoisted_20$1 = ["title"];
	var _hoisted_21$1 = {
		key: 0,
		class: "sp-scroll max-h-[45%] shrink-0 overflow-auto border-b border-sp-line bg-sp-elev px-3 py-2"
	};
	var _hoisted_22$1 = { class: "flex flex-wrap items-center gap-x-2 gap-y-1" };
	var _hoisted_23$1 = { class: "font-mono text-xs whitespace-nowrap text-sp-fg" };
	var _hoisted_24$1 = { class: "font-mono text-[10px] whitespace-nowrap text-sp-faint" };
	var _hoisted_25$1 = { class: "mt-2 grid gap-x-4 gap-y-1 [grid-template-columns:repeat(auto-fit,minmax(190px,1fr))]" };
	var _hoisted_26$1 = ["title"];
	var _hoisted_27$1 = ["title"];
	var _hoisted_28$1 = {
		key: 0,
		class: "font-mono text-[11px] text-sp-ghost"
	};
	var _hoisted_29$1 = { class: "mt-2 font-mono text-[10px] text-sp-faint" };
	var _hoisted_30$1 = { class: "mt-2 flex items-center gap-2" };
	var _hoisted_31$1 = {
		key: 0,
		class: "py-8 text-center text-xs text-sp-faint"
	};
	var _hoisted_32$1 = ["onClick"];
	var _hoisted_33$1 = { class: "w-14 shrink-0 truncate font-mono text-[10px] text-sp-faint" };
	var _hoisted_34$1 = { class: "min-w-0 flex-1 truncate font-mono text-[11px] text-sp-body" };
	var _hoisted_35$1 = { class: "shrink-0 font-mono text-[10px] text-sp-ghost" };
	var ROW$1 = 30;
	var OVERSCAN$1 = 6;
	var MvtView_default = defineComponent({
		name: "MvtView",
		__name: "MvtView",
		props: { tile: {} },
		setup(__props) {
			const props = __props;
			const TYPE_LABELS = [
				"未知",
				"点",
				"线",
				"面"
			];
			const TYPE_CLASSES = [
				"bg-sp-ghost/15 text-sp-muted",
				"bg-sp-ok/15 text-sp-ok",
				"bg-sp-info/15 text-sp-info",
				"bg-sp-warn/15 text-sp-warn"
			];
			const active = ref(0);
			const selected = ref(null);
			const copied = ref(false);
			const layer = computed(() => props.tile.layers[active.value] ?? props.tile.layers[0]);
			const totalFeatures = computed(() => props.tile.layers.reduce((n, l) => n + l.features.length, 0));
			const scroller = ref(null);
			const scrollTop = ref(0);
			const viewH = ref(400);
			let ro = null;
			const start = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW$1) - OVERSCAN$1));
			const end = computed(() => Math.min(layer.value.features.length, start.value + Math.ceil(viewH.value / ROW$1) + 12));
			const visible = computed(() => layer.value.features.slice(start.value, end.value));
			const selectedFeature = computed(() => selected.value == null ? null : layer.value.features[selected.value] ?? null);
			function onScroll(e) {
				scrollTop.value = e.target.scrollTop;
			}
			onMounted(() => {
				const el = scroller.value;
				if (!el) return;
				viewH.value = el.clientHeight || 400;
				ro = new ResizeObserver(() => {
					viewH.value = el.clientHeight || 400;
				});
				ro.observe(el);
			});
			onBeforeUnmount(() => {
				ro?.disconnect();
				ro = null;
			});
			watch(active, () => {
				selected.value = null;
				scrollTop.value = 0;
				scroller.value?.scrollTo({ top: 0 });
			});
			function fmtBytes(n) {
				if (n < 1024) return `${n} B`;
				if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
				return `${(n / 1024 / 1024).toFixed(2)} MB`;
			}
			function bboxText(b) {
				return b ? `${b[0]},${b[1]} → ${b[2]},${b[3]}` : "—";
			}
			function typeSummary(l) {
				const parts = [];
				for (let i = 1; i < 4; i++) if (l.typeCounts[i]) parts.push(`${TYPE_LABELS[i]} ${l.typeCounts[i]}`);
				return parts.join(" · ") || "—";
			}
			function tagsText(f) {
				if (!f.tags.length) return "(无属性)";
				const parts = f.tags.slice(0, 4).map((t) => `${t.key}=${String(t.value)}`);
				if (f.tags.length > 4) parts.push("…");
				return parts.join(" · ");
			}
			function coordsText(f) {
				if (!f.coords.length) return "—";
				return `(${f.coords.slice(0, 8).join(", ")}${f.coords.length > 8 ? ", …" : ""})`;
			}
			async function copyFeature() {
				const f = selectedFeature.value;
				if (!f) return;
				const json = JSON.stringify({
					id: f.id,
					type: TYPE_LABELS[f.type],
					tags: Object.fromEntries(f.tags.map((t) => [t.key, t.value])),
					pointCount: f.pointCount,
					parts: f.parts,
					bbox: f.bbox,
					coords: f.coords
				}, null, 2);
				copied.value = await copyText(json);
				setTimeout(() => copied.value = false, 1200);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$7, [createBaseVNode("div", _hoisted_2$7, [
					_cache[1] || (_cache[1] = createBaseVNode("span", { class: "whitespace-nowrap rounded bg-sp-info/15 px-1.5 py-0.5 font-semibold text-sp-info" }, "MVT", -1)),
					createBaseVNode("span", _hoisted_3$6, toDisplayString(fmtBytes(__props.tile.size)), 1),
					_cache[2] || (_cache[2] = createBaseVNode("span", { class: "text-sp-ghost" }, "·", -1)),
					createBaseVNode("span", _hoisted_4$6, toDisplayString(__props.tile.layers.length) + " 图层", 1),
					_cache[3] || (_cache[3] = createBaseVNode("span", { class: "text-sp-ghost" }, "·", -1)),
					createBaseVNode("span", _hoisted_5$6, toDisplayString(totalFeatures.value) + " 要素", 1),
					_cache[4] || (_cache[4] = createBaseVNode("span", { class: "text-sp-ghost" }, "·", -1)),
					createBaseVNode("span", _hoisted_6$6, "解析 " + toDisplayString(__props.tile.ms) + "ms", 1),
					_cache[5] || (_cache[5] = createBaseVNode("span", { class: "ml-auto hidden text-sp-ghost sm:inline" }, "坐标为 extent 网格坐标", -1))
				]), createBaseVNode("div", _hoisted_7$6, [createBaseVNode("div", _hoisted_8$5, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.tile.layers, (l, i) => {
					return openBlock(), createElementBlock("button", {
						key: l.name,
						class: normalizeClass(["w-full px-3 py-2 text-left transition-colors", i === active.value ? "sp-on-soft bg-sp-accent-soft text-sp-accent-fg" : "text-sp-body hover:bg-sp-hover"]),
						onClick: ($event) => active.value = i
					}, [createBaseVNode("div", {
						class: "truncate font-mono text-xs",
						title: l.name
					}, toDisplayString(l.name), 9, _hoisted_10$4), createBaseVNode("div", _hoisted_11$4, [createBaseVNode("span", null, toDisplayString(l.features.length) + " 要素", 1), createBaseVNode("span", null, "v" + toDisplayString(l.version), 1)])], 10, _hoisted_9$4);
				}), 128))]), createBaseVNode("div", _hoisted_12$4, [
					createBaseVNode("div", _hoisted_13$4, [
						createBaseVNode("div", _hoisted_14$4, [
							createBaseVNode("span", {
								class: "min-w-0 truncate font-mono text-xs text-sp-fg",
								title: layer.value.name
							}, toDisplayString(layer.value.name), 9, _hoisted_15$3),
							createBaseVNode("span", _hoisted_16$3, "v" + toDisplayString(layer.value.version), 1),
							createBaseVNode("span", _hoisted_17$3, "extent " + toDisplayString(layer.value.extent), 1),
							layer.value.truncated ? (openBlock(), createElementBlock("span", _hoisted_18$2, "已截断")) : createCommentVNode("", true)
						]),
						createBaseVNode("div", _hoisted_19$1, " 类型 " + toDisplayString(typeSummary(layer.value)) + " · 包围盒 " + toDisplayString(bboxText(layer.value.bbox)) + " · 键 " + toDisplayString(layer.value.keys.length) + " / 值 " + toDisplayString(layer.value.values.length), 1),
						layer.value.keys.length ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: "mt-0.5 truncate font-mono text-[10px] text-sp-ghost",
							title: layer.value.keys.join(", ")
						}, [createTextVNode(" keys: " + toDisplayString(layer.value.keys.slice(0, 8).join(", ")), 1), layer.value.keys.length > 8 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" …(+" + toDisplayString(layer.value.keys.length - 8) + ")", 1)], 64)) : createCommentVNode("", true)], 8, _hoisted_20$1)) : createCommentVNode("", true)
					]),
					selectedFeature.value ? (openBlock(), createElementBlock("div", _hoisted_21$1, [
						createBaseVNode("div", _hoisted_22$1, [
							createBaseVNode("span", _hoisted_23$1, "要素 " + toDisplayString(selectedFeature.value.id ?? "(无 id)"), 1),
							createBaseVNode("span", { class: normalizeClass(["rounded px-1.5 py-0.5 text-[10px]", TYPE_CLASSES[selectedFeature.value.type]]) }, toDisplayString(TYPE_LABELS[selectedFeature.value.type]), 3),
							createBaseVNode("span", _hoisted_24$1, toDisplayString(selectedFeature.value.pointCount) + " 个坐标点 · " + toDisplayString(selectedFeature.value.parts) + " 个子路径 ", 1),
							createBaseVNode("button", {
								class: "ml-auto shrink-0 rounded px-1.5 py-0.5 text-[10px] text-sp-faint transition-colors hover:bg-sp-hover hover:text-sp-fg",
								onClick: _cache[0] || (_cache[0] = ($event) => selected.value = null)
							}, " 关闭 ")
						]),
						createBaseVNode("div", _hoisted_25$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(selectedFeature.value.tags, (t) => {
							return openBlock(), createElementBlock("div", {
								key: t.key,
								class: "flex min-w-0 gap-2 font-mono text-[11px]"
							}, [createBaseVNode("span", {
								class: "max-w-[45%] shrink-0 truncate text-sp-info",
								title: t.key
							}, toDisplayString(t.key), 9, _hoisted_26$1), createBaseVNode("span", {
								class: "min-w-0 truncate text-sp-body",
								title: String(t.value)
							}, toDisplayString(t.value), 9, _hoisted_27$1)]);
						}), 128)), !selectedFeature.value.tags.length ? (openBlock(), createElementBlock("div", _hoisted_28$1, "(无属性)")) : createCommentVNode("", true)]),
						createBaseVNode("div", _hoisted_29$1, " bbox " + toDisplayString(bboxText(selectedFeature.value.bbox)) + " · 坐标 " + toDisplayString(coordsText(selectedFeature.value)), 1),
						createBaseVNode("div", _hoisted_30$1, [createBaseVNode("button", {
							class: "rounded-md bg-sp-accent-solid px-2.5 py-1 text-[11px] text-sp-on-accent transition-colors hover:opacity-90",
							onClick: copyFeature
						}, toDisplayString(copied.value ? "已复制" : "复制要素 JSON"), 1), _cache[6] || (_cache[6] = createBaseVNode("span", { class: "text-[10px] text-sp-ghost" }, "属性已按 key → value 展开", -1))])
					])) : createCommentVNode("", true),
					createBaseVNode("div", {
						ref_key: "scroller",
						ref: scroller,
						class: "sp-scroll min-h-0 flex-1 overflow-auto",
						onScrollPassive: onScroll
					}, [!layer.value.features.length ? (openBlock(), createElementBlock("div", _hoisted_31$1, "(该图层没有要素)")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
						createBaseVNode("div", { style: normalizeStyle({ height: `${start.value * ROW$1}px` }) }, null, 4),
						(openBlock(true), createElementBlock(Fragment, null, renderList(visible.value, (f, i) => {
							return openBlock(), createElementBlock("div", {
								key: start.value + i,
								class: normalizeClass(["flex cursor-pointer items-center gap-2 border-l-2 px-3 transition-colors", selected.value === start.value + i ? "sp-on-soft border-sp-accent bg-sp-accent-soft" : "border-transparent hover:bg-sp-hover"]),
								style: normalizeStyle({ height: `${ROW$1}px` }),
								onClick: ($event) => selected.value = selected.value === start.value + i ? null : start.value + i
							}, [
								createBaseVNode("span", _hoisted_33$1, toDisplayString(f.id ?? "—"), 1),
								createBaseVNode("span", { class: normalizeClass(["shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px]", TYPE_CLASSES[f.type]]) }, toDisplayString(TYPE_LABELS[f.type]), 3),
								createBaseVNode("span", _hoisted_34$1, toDisplayString(tagsText(f)), 1),
								createBaseVNode("span", _hoisted_35$1, toDisplayString(f.pointCount) + " 点", 1)
							], 14, _hoisted_32$1);
						}), 128)),
						createBaseVNode("div", { style: normalizeStyle({ height: `${Math.max(0, layer.value.features.length - end.value) * ROW$1}px` }) }, null, 4)
					], 64))], 544)
				])])]);
			};
		}
	});
	var _hoisted_1$6 = { class: "flex min-h-0 flex-1 flex-col" };
	var _hoisted_2$6 = {
		key: 0,
		class: "flex min-h-0 flex-1 items-center justify-center"
	};
	var _hoisted_3$5 = {
		key: 2,
		class: "flex min-h-0 flex-1 flex-col"
	};
	var _hoisted_4$5 = { class: "flex min-h-9 shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-sp-border px-3 py-1.5 font-mono text-[10px] text-sp-faint" };
	var _hoisted_5$5 = { class: "whitespace-nowrap" };
	var _hoisted_6$5 = { class: "whitespace-nowrap" };
	var _hoisted_7$5 = {
		key: 0,
		class: "whitespace-nowrap text-sp-warn"
	};
	var _hoisted_8$4 = ["title", "onClick"];
	var _hoisted_9$3 = {
		key: 1,
		class: "mr-1 w-3 shrink-0"
	};
	var _hoisted_10$3 = { class: "shrink-0 text-sp-info" };
	var _hoisted_11$3 = { class: "ml-1.5 shrink-0 text-sp-ghost" };
	var _hoisted_12$3 = ["title"];
	var _hoisted_13$3 = {
		key: 1,
		class: "sp-scroll min-h-0 flex-1 overflow-auto p-4"
	};
	var _hoisted_14$3 = { class: "rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border" };
	var _hoisted_15$2 = { class: "text-xs text-sp-warn" };
	var _hoisted_16$2 = { class: "mt-1 text-[11px] text-sp-faint" };
	var _hoisted_17$2 = { class: "mt-1 break-all font-mono text-[11px] text-sp-ghost" };
	var MAX_ROWS = 2e4;
	var MAX_COPY_NODES = 2e4;
	var ROW = 22;
	var OVERSCAN = 10;
	var ProtoView_default = defineComponent({
		name: "ProtoView",
		__name: "ProtoView",
		props: {
			bytes: {},
			url: {}
		},
		setup(__props) {
			const props = __props;
			const loading = ref(true);
			const mvt = shallowRef(null);
			const wire = shallowRef(null);
			const parseMs = ref(0);
			const failed = ref(false);
			let timer;
			function parse() {
				const bytes = props.bytes;
				mvt.value = null;
				wire.value = null;
				failed.value = false;
				if (!bytes || bytes.length === 0) {
					loading.value = false;
					return;
				}
				const t0 = performance.now();
				const tile = decodeMvtTile(bytes);
				if (tile) {
					mvt.value = tile;
					parseMs.value = Math.round((performance.now() - t0) * 10) / 10;
					loading.value = false;
					return;
				}
				const w = decodeProtobufWire(bytes);
				wire.value = w;
				failed.value = w.fields.length === 0;
				parseMs.value = Math.round((performance.now() - t0) * 10) / 10;
				loading.value = false;
			}
			watch(() => props.bytes, () => {
				loading.value = true;
				clearTimeout(timer);
				timer = setTimeout(parse, 0);
			}, { immediate: true });
			onBeforeUnmount(() => clearTimeout(timer));
			const expanded = ref(new Set());
			const rows = computed(() => {
				const fields = wire.value?.fields;
				if (!fields) return [];
				const out = [];
				const walk = (list, depth, prefix) => {
					for (let i = 0; i < list.length; i++) {
						if (out.length >= MAX_ROWS) return;
						const f = list[i];
						const path = `${prefix}/${f.no}:${i}`;
						out.push({
							f,
							depth,
							path
						});
						if (f.msg && expanded.value.has(path)) walk(f.msg, depth + 1, path);
					}
				};
				walk(fields, 0, "");
				return out;
			});
			const truncatedRows = computed(() => rows.value.length >= MAX_ROWS);
			function toggle(path) {
				const next = new Set(expanded.value);
				if (next.has(path)) next.delete(path);
				else next.add(path);
				expanded.value = next;
			}
			const scroller = ref(null);
			const scrollTop = ref(0);
			const viewH = ref(400);
			let ro = null;
			const first = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW) - OVERSCAN));
			const last = computed(() => Math.min(rows.value.length, Math.ceil((scrollTop.value + viewH.value) / ROW) + OVERSCAN));
			const visibleRows = computed(() => rows.value.slice(first.value, last.value));
			function onScroll(e) {
				scrollTop.value = e.target.scrollTop;
			}
			function bindScroller() {
				const el = scroller.value;
				if (!el) return;
				viewH.value = el.clientHeight || 400;
				ro?.disconnect();
				ro = new ResizeObserver(() => {
					viewH.value = el.clientHeight || 400;
				});
				ro.observe(el);
			}
			onMounted(bindScroller);
			onBeforeUnmount(() => {
				ro?.disconnect();
				ro = null;
			});
			watch(wire, async () => {
				expanded.value = new Set();
				scrollTop.value = 0;
				await nextTick();
				bindScroller();
				scroller.value?.scrollTo({ top: 0 });
			});
			function wireLabel(w) {
				if (w === 0) return "varint";
				if (w === 1) return "fixed64";
				if (w === 5) return "fixed32";
				return "bytes";
			}
			function timestampOf(num) {
				if (!num) return null;
				const n = Number(num);
				if (!Number.isFinite(n)) return null;
				if (n >= 1e12 && n <= 42e11) return `${new Date(n).toLocaleString()} (ms)`;
				if (n >= 1e9 && n <= 42e8) return `${new Date(n * 1e3).toLocaleString()} (s)`;
				return null;
			}
			function escapeText(s, max = 160) {
				const clipped = s.length > max ? `${s.slice(0, max)}…` : s;
				return JSON.stringify(clipped);
			}
			function fieldValue(f) {
				if (f.kind === "varint" && f.num != null) {
					const ts = timestampOf(f.num);
					return { text: `= ${f.num}${ts ? ` · ${ts}` : ""}` };
				}
				if (f.kind === "fixed64") return { text: `double = ${f.asDouble} · ${f.hex}` };
				if (f.kind === "fixed32") return { text: `float = ${f.asFloat} · ${f.hex}` };
				if (f.text != null) return {
					text: `string ${escapeText(f.text)}`,
					title: f.text
				};
				if (f.msg) return { text: `message (${f.msg.length} 字段)` };
				if (f.packed) return { text: `packed [${f.packed.slice(0, 10).join(", ")}${f.packed.length > 10 ? ", …" : ""}] (${f.packed.length} 项)` };
				return { text: `bytes (${f.size ?? 0} B) ${f.hex ?? ""}` };
			}
			function toPlain(list, counter) {
				const out = [];
				for (const f of list) {
					if (counter.n++ > MAX_COPY_NODES) break;
					const item = {
						no: f.no,
						wire: wireLabel(f.wire)
					};
					if (f.kind === "varint") item.value = f.num;
					else if (f.kind === "fixed64") item.value = f.asDouble;
					else if (f.kind === "fixed32") item.value = f.asFloat;
					else if (f.text != null) item.value = f.text;
					else if (f.msg) item.value = toPlain(f.msg, counter);
					else if (f.packed) item.value = f.packed;
					else item.value = {
						hex: f.hex,
						size: f.size
					};
					out.push(item);
				}
				return out;
			}
			const copied = ref(false);
			async function copyTree() {
				if (!wire.value || !wire.value.fields.length) return;
				const json = JSON.stringify(toPlain(wire.value.fields, { n: 0 }), null, 2);
				copied.value = await copyText(json);
				setTimeout(() => copied.value = false, 1200);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$6, [loading.value ? (openBlock(), createElementBlock("div", _hoisted_2$6, [..._cache[0] || (_cache[0] = [createBaseVNode("span", { class: "text-xs text-sp-faint" }, "正在解析二进制响应…", -1)])])) : mvt.value ? (openBlock(), createBlock(MvtView_default, {
					key: 1,
					tile: mvt.value,
					class: "min-h-0 flex-1"
				}, null, 8, ["tile"])) : (openBlock(), createElementBlock("div", _hoisted_3$5, [createBaseVNode("div", _hoisted_4$5, [wire.value && wire.value.fields.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					_cache[1] || (_cache[1] = createBaseVNode("span", { class: "whitespace-nowrap rounded bg-sp-bool/15 px-1.5 py-0.5 font-semibold text-sp-bool" }, "Protobuf", -1)),
					createBaseVNode("span", _hoisted_5$5, "不是 MVT · " + toDisplayString(wire.value.fields.length) + " 个顶层字段", 1),
					_cache[2] || (_cache[2] = createBaseVNode("span", { class: "text-sp-ghost" }, "·", -1)),
					createBaseVNode("span", _hoisted_6$5, "解析 " + toDisplayString(parseMs.value) + "ms", 1),
					truncatedRows.value ? (openBlock(), createElementBlock("span", _hoisted_7$5, "· 字段树超过 " + toDisplayString(MAX_ROWS) + " 行,已截断")) : createCommentVNode("", true),
					createBaseVNode("button", {
						class: "ml-auto shrink-0 rounded-md bg-sp-accent-solid px-2 py-1 text-[10px] text-sp-on-accent transition-colors hover:opacity-90",
						onClick: copyTree
					}, toDisplayString(copied.value ? "已复制" : "复制 JSON"), 1)
				], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[3] || (_cache[3] = createBaseVNode("span", { class: "whitespace-nowrap rounded bg-sp-warn/15 px-1.5 py-0.5 font-semibold text-sp-warn" }, "未识别", -1)), _cache[4] || (_cache[4] = createBaseVNode("span", { class: "whitespace-nowrap" }, "不是有效的 MVT / protobuf 数据", -1))], 64))]), wire.value && wire.value.fields.length ? (openBlock(), createElementBlock("div", {
					key: 0,
					ref_key: "scroller",
					ref: scroller,
					class: "sp-scroll min-h-0 flex-1 overflow-auto px-3 py-1 font-mono text-xs",
					onScrollPassive: onScroll
				}, [
					createBaseVNode("div", { style: normalizeStyle({ height: `${first.value * ROW}px` }) }, null, 4),
					(openBlock(true), createElementBlock(Fragment, null, renderList(visibleRows.value, (r) => {
						return openBlock(), createElementBlock("div", {
							key: r.path,
							class: "flex items-center whitespace-nowrap",
							style: normalizeStyle({
								height: `${ROW}px`,
								paddingLeft: `${r.depth * 14}px`
							})
						}, [
							r.f.msg ? (openBlock(), createElementBlock("button", {
								key: 0,
								class: "mr-1 w-3 shrink-0 text-left text-sp-faint hover:text-sp-fg",
								title: expanded.value.has(r.path) ? "折叠" : "展开",
								onClick: ($event) => toggle(r.path)
							}, toDisplayString(expanded.value.has(r.path) ? "▾" : "▸"), 9, _hoisted_8$4)) : (openBlock(), createElementBlock("span", _hoisted_9$3)),
							createBaseVNode("span", _hoisted_10$3, "#" + toDisplayString(r.f.no), 1),
							createBaseVNode("span", _hoisted_11$3, toDisplayString(wireLabel(r.f.wire)), 1),
							createBaseVNode("span", {
								class: "ml-2 min-w-0 truncate text-sp-body",
								title: fieldValue(r.f).title
							}, toDisplayString(fieldValue(r.f).text), 9, _hoisted_12$3)
						], 4);
					}), 128)),
					createBaseVNode("div", { style: normalizeStyle({ height: `${Math.max(0, rows.value.length - last.value) * ROW}px` }) }, null, 4)
				], 544)) : (openBlock(), createElementBlock("div", _hoisted_13$3, [createBaseVNode("div", _hoisted_14$3, [
					createBaseVNode("p", _hoisted_15$2, toDisplayString(__props.bytes && __props.bytes.length ? `响应体 ${__props.bytes.length} 字节,但无法按 protobuf / MVT 解析` : "响应体为空或原始字节已不可用"), 1),
					createBaseVNode("p", _hoisted_16$2, toDisplayString(wire.value?.error ? `线格式错误:${wire.value.error}` : "可能是图片、压缩包等其他二进制格式。"), 1),
					createBaseVNode("p", _hoisted_17$2, toDisplayString(__props.url), 1),
					_cache[5] || (_cache[5] = createBaseVNode("p", { class: "mt-2 text-[11px] text-sp-faint" }, "可在 Hex 页查看原始字节,或用顶栏「下载响应体」保存后用专门工具解析。", -1))
				])]))]))]);
			};
		}
	});
	var _hoisted_1$5 = { class: "sp-scroll max-h-48 shrink-0 overflow-auto border-b border-sp-border bg-sp-bg" };
	var _hoisted_2$5 = ["title", "onClick"];
	var _hoisted_3$4 = { class: "w-8 shrink-0 text-right text-sp-ghost" };
	var _hoisted_4$4 = { class: "max-w-[40%] shrink-0 truncate text-sp-info" };
	var _hoisted_5$4 = { class: "min-w-0 flex-1 truncate text-sp-faint" };
	var _hoisted_6$4 = { class: "rounded-[2px] bg-sp-warn/35 text-sp-fg" };
	var _hoisted_7$4 = ["onClick"];
	var _hoisted_8$3 = {
		key: 0,
		class: "px-3 py-1 text-[11px] text-sp-faint"
	};
	var LIMIT = 200;
	var HitList_default = defineComponent({
		name: "HitList",
		__name: "HitList",
		props: {
			idx: {},
			text: {},
			hits: {},
			lens: {},
			active: {}
		},
		emits: ["select", "locate"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const items = computed(() => {
				const out = [];
				const n = Math.min(props.hits.length, LIMIT);
				for (let i = 0; i < n; i++) {
					const off = props.hits[i];
					const len = props.lens[i] ?? 0;
					const node = nodeAt(props.idx, off);
					out.push({
						i,
						path: node === -1 ? "$" : pathOf(props.idx, props.text, node),
						pre: props.text.slice(Math.max(0, off - 30), off),
						hit: props.text.slice(off, off + Math.min(len, 120)),
						post: props.text.slice(off + len, off + len + 30)
					});
				}
				return out;
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$5, [(openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (it) => {
					return openBlock(), createElementBlock("div", {
						key: it.i,
						class: normalizeClass(["flex cursor-pointer items-center gap-2 px-3 py-0.5 font-mono text-[11px] hover:bg-sp-hover", it.i === __props.active ? "sp-on-soft bg-sp-accent-soft" : ""]),
						title: it.path,
						onClick: ($event) => emit("select", it.i)
					}, [
						createBaseVNode("span", _hoisted_3$4, toDisplayString(it.i + 1), 1),
						createBaseVNode("span", _hoisted_4$4, toDisplayString(it.path), 1),
						createBaseVNode("span", _hoisted_5$4, [
							createBaseVNode("span", null, toDisplayString(it.pre), 1),
							createBaseVNode("span", _hoisted_6$4, toDisplayString(it.hit), 1),
							createBaseVNode("span", null, toDisplayString(it.hit.length >= 120 ? "…" : it.post), 1)
						]),
						createBaseVNode("button", {
							class: "shrink-0 rounded px-1 text-sp-muted hover:bg-sp-hover hover:text-sp-fg",
							title: "在 JSON 树中定位",
							onClick: withModifiers(($event) => emit("locate", it.i), ["stop"])
						}, "树", 8, _hoisted_7$4)
					], 10, _hoisted_2$5);
				}), 128)), __props.hits.length > LIMIT ? (openBlock(), createElementBlock("div", _hoisted_8$3, "仅列出前 " + toDisplayString(LIMIT) + " 条,共 " + toDisplayString(__props.hits.length) + " 处;用 Enter / ↑↓ 逐个跳转", 1)) : createCommentVNode("", true)]);
			};
		}
	});
	var _hoisted_1$4 = { key: 0 };
	var _hoisted_2$4 = ["data-node"];
	var _hoisted_3$3 = { class: "font-mono text-xs text-sp-faint" };
	var _hoisted_4$3 = { class: "font-mono text-[11px] text-sp-ghost" };
	var _hoisted_5$3 = { class: "font-mono text-xs text-sp-faint" };
	var _hoisted_6$3 = ["title"];
	var _hoisted_7$3 = {
		key: 0,
		class: "ml-4 border-l border-sp-border pl-3"
	};
	var _hoisted_8$2 = ["data-node"];
	var _hoisted_9$2 = { class: "flex max-h-[80vh] w-full max-w-3xl flex-col rounded-xl bg-sp-elev shadow-2xl shadow-black/60 ring-1 ring-sp-border" };
	var _hoisted_10$2 = { class: "flex items-center justify-between border-b border-sp-border px-4 py-2.5" };
	var _hoisted_11$2 = { class: "font-mono text-xs font-semibold text-sp-fg" };
	var _hoisted_12$2 = { class: "flex items-center gap-2" };
	var _hoisted_13$2 = { class: "sp-scroll flex-1 overflow-auto p-4 font-mono text-xs break-all whitespace-pre-wrap text-sp-body" };
	var _hoisted_14$2 = {
		key: 3,
		class: "pointer-events-none fixed bottom-8 left-1/2 z-[2147483647] -translate-x-1/2 rounded-lg bg-sp-input px-3 py-1.5 font-mono text-xs text-sp-fg shadow-lg shadow-black/40 ring-1 ring-sp-border"
	};
	var toast = ref("");
	var toastTimer;
	function flashToast(text) {
		toast.value = text;
		if (toastTimer) clearTimeout(toastTimer);
		toastTimer = setTimeout(() => toast.value = "", 1200);
	}
	var JsonIndexTree_default = defineComponent({
		name: "JsonIndexTree",
		__name: "JsonIndexTree",
		props: {
			ctx: {},
			node: {},
			depth: {}
		},
		setup(__props, { expose: __expose }) {
			const props = __props;
			const WINDOW = 300;
			const STR_LIMIT = 500;
			const rootEl = ref(null);
			const longStr = ref(null);
			onMounted(() => {
				if (props.depth === 0) props.ctx.rootEl = rootEl.value;
			});
			const idx = computed(() => props.ctx.idx);
			const kind = computed(() => idx.value.kinds[props.node]);
			const isContainer = computed(() => kind.value <= JsonKind.Array);
			const isArr = computed(() => kind.value === JsonKind.Array);
			const isRoot = computed(() => idx.value.parents[props.node] === -1);
			const isOpen = computed(() => props.depth < 2 ? !props.ctx.collapsed.has(props.node) : props.ctx.expanded.has(props.node));
			const label = computed(() => {
				if (idx.value.keys[props.node] !== 0xffffffff) return keyText(idx.value, props.ctx.text, props.node);
				return isRoot.value ? void 0 : `[${idx.value.ords[props.node]}]`;
			});
			function count() {
				const c = props.ctx.countCache.get(props.node);
				if (c !== void 0) return c;
				const n = childCount(idx.value, props.node);
				props.ctx.countCache.set(props.node, n);
				return n;
			}
			const total = computed(() => isContainer.value ? count() : 0);
			const from = computed(() => props.ctx.winFrom.get(props.node) ?? 0);
			const children = computed(() => {
				if (!isContainer.value || !isOpen.value) return [];
				return childrenRange(idx.value, props.node, from.value, Math.min(from.value + WINDOW, total.value));
			});
			const prevCount = computed(() => Math.min(WINDOW, from.value));
			const nextCount = computed(() => Math.max(0, Math.min(WINDOW, total.value - from.value - WINDOW)));
			function page(delta) {
				const next = Math.max(0, Math.min(total.value - 1, from.value + delta * WINDOW));
				props.ctx.winFrom.set(props.node, next);
			}
			const hits = computed(() => props.ctx.subtreeHits.get(props.node) ?? 0);
			const isActive = computed(() => props.ctx.activeNode === props.node);
			const leaf = computed(() => {
				const { text } = props.ctx;
				const s = idx.value.starts[props.node];
				const e = idx.value.ends[props.node];
				const raw = text.slice(s, e);
				const isStr = kind.value === JsonKind.String;
				const overflow = isStr && raw.length - 2 > STR_LIMIT;
				const end = overflow ? s + STR_LIMIT + 1 : e;
				const innerStart = isStr ? s + 1 : s;
				const segs = [];
				const hs = props.ctx.hits;
				let k = lowerBound(hs, innerStart);
				if (k > 0) k--;
				let cur = innerStart;
				for (; k < hs.length && hs[k] < end; k++) {
					const he = hs[k] + (props.ctx.lens[k] ?? 0);
					if (he <= cur) continue;
					const h = Math.max(hs[k], cur);
					const heClamped = Math.min(he, end);
					if (h > cur) segs.push({
						t: text.slice(cur, h),
						k: -1
					});
					segs.push({
						t: text.slice(h, heClamped),
						k
					});
					cur = heClamped;
				}
				if (cur < end) segs.push({
					t: text.slice(cur, end),
					k: -1
				});
				return {
					segs,
					raw,
					isStr,
					overflow
				};
			});
			const VALUE_CLASS = {
				[JsonKind.String]: "text-sp-ok",
				[JsonKind.Number]: "text-sp-warn",
				[JsonKind.Literal]: "text-sp-bool"
			};
			function valueClass() {
				const raw = leaf.value.raw;
				if (kind.value === JsonKind.Literal && raw === "null") return "text-sp-err";
				return VALUE_CLASS[kind.value] ?? "text-sp-body";
			}
			function preview(s) {
				return s.length > 24 ? `${s.slice(0, 24)}…` : s;
			}
			async function copySnippet(text, label) {
				flashToast(await copyText(text) ? label : "复制失败");
			}
			function copyKey() {
				if (label.value !== void 0) copySnippet(label.value, `已复制属性名 ${preview(label.value)}`);
			}
			function leafText() {
				const raw = leaf.value.raw;
				if (!leaf.value.isStr) return raw;
				return raw.includes("\\") ? JSON.parse(raw) : raw.slice(1, -1);
			}
			function copyLeaf() {
				const t = leafText();
				copySnippet(t, `已复制值 ${preview(t)}`);
			}
			function copySubtree() {
				if (!isContainer.value) return;
				const json = props.ctx.text.slice(idx.value.starts[props.node], idx.value.ends[props.node]);
				copySnippet(json, `已复制 JSON(${fmtBytes(json.length)})`);
			}
			function toggle(e) {
				if (e.detail > 1) return;
				const set = props.depth < 2 ? props.ctx.collapsed : props.ctx.expanded;
				if (set.has(props.node)) set.delete(props.node);
				else set.add(props.node);
			}
			function openLong() {
				if (leaf.value.isStr) longStr.value = leafText();
			}
			async function copyLong() {
				if (longStr.value) await copySnippet(longStr.value, `已复制 ${fmtBytes(longStr.value.length)}`);
			}
			function downloadLong() {
				if (longStr.value) downloadText(`${label.value ?? "value"}.txt`, longStr.value, "text/plain");
			}
			async function reveal(target) {
				const { idx: ix, expanded, collapsed, winFrom } = props.ctx;
				let child = target;
				for (let a = ix.parents[child]; a !== -1; a = ix.parents[a]) {
					if (ix.ords[child] >= WINDOW) winFrom.set(a, Math.max(0, ix.ords[child] - 50));
					if (ix.parents[a] === -1 || ix.parents[ix.parents[a]] === -1) collapsed.delete(a);
					else expanded.add(a);
					child = a;
				}
				await nextTick();
				const el = props.ctx.rootEl?.querySelector(`[data-node="${target}"]`);
				const scroller = el?.closest(".overflow-auto");
				if (el && scroller) scroller.scrollTop = el.offsetTop - scroller.clientHeight / 2;
			}
			__expose({ reveal });
			return (_ctx, _cache) => {
				const _component_JsonIndexTree = resolveComponent("JsonIndexTree", true);
				return openBlock(), createElementBlock("div", {
					ref_key: "rootEl",
					ref: rootEl,
					class: "min-w-0"
				}, [
					isContainer.value ? (openBlock(), createElementBlock("div", _hoisted_1$4, [createBaseVNode("div", {
						"data-node": __props.node,
						class: normalizeClass(["flex cursor-pointer items-center gap-1 rounded py-0.5 hover:bg-sp-hover", isActive.value ? "sp-on-soft bg-sp-accent-soft ring-1 ring-inset ring-sp-accent/40" : ""]),
						title: "双击复制子树 JSON",
						onClick: toggle,
						onDblclick: copySubtree
					}, [
						(openBlock(), createElementBlock("svg", {
							class: normalizeClass(["h-3.5 w-3.5 shrink-0 text-sp-faint transition-transform", isOpen.value ? "rotate-90" : ""]),
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							onDblclick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
						}, [..._cache[6] || (_cache[6] = [createBaseVNode("path", { d: "m9 18 6-6-6-6" }, null, -1)])], 34)),
						label.value !== void 0 ? (openBlock(), createElementBlock("span", {
							key: 0,
							class: "shrink-0 font-mono text-xs text-sp-info",
							title: "双击复制属性名",
							onDblclick: withModifiers(copyKey, ["stop"])
						}, toDisplayString(label.value), 33)) : createCommentVNode("", true),
						createBaseVNode("span", _hoisted_3$3, toDisplayString(isArr.value ? "[" : "{"), 1),
						createBaseVNode("span", _hoisted_4$3, toDisplayString(total.value) + " " + toDisplayString(isArr.value ? "items" : "keys"), 1),
						createBaseVNode("span", _hoisted_5$3, toDisplayString(isArr.value ? "]" : "}"), 1),
						hits.value > 0 ? (openBlock(), createElementBlock("span", {
							key: 1,
							class: "ml-1 rounded-full bg-sp-warn/20 px-1.5 font-mono text-[10px] leading-4 text-sp-warn",
							title: `子树内 ${hits.value} 处命中`
						}, toDisplayString(hits.value), 9, _hoisted_6$3)) : createCommentVNode("", true)
					], 42, _hoisted_2$4), isOpen.value ? (openBlock(), createElementBlock("div", _hoisted_7$3, [
						from.value > 0 ? (openBlock(), createElementBlock("button", {
							key: 0,
							class: "my-0.5 font-mono text-[11px] text-sp-accent-fg hover:text-sp-accent-fg",
							title: "显示前面一页",
							onClick: _cache[1] || (_cache[1] = ($event) => page(-1))
						}, " « 前 " + toDisplayString(prevCount.value) + " 项(第 1 ~ " + toDisplayString(from.value) + " 项) ", 1)) : createCommentVNode("", true),
						(openBlock(true), createElementBlock(Fragment, null, renderList(children.value, (c) => {
							return openBlock(), createElementBlock("div", {
								key: c,
								class: "min-w-0"
							}, [createVNode(_component_JsonIndexTree, {
								ctx: __props.ctx,
								node: c,
								depth: __props.depth + 1
							}, null, 8, [
								"ctx",
								"node",
								"depth"
							])]);
						}), 128)),
						nextCount.value > 0 ? (openBlock(), createElementBlock("button", {
							key: 1,
							class: "my-0.5 font-mono text-[11px] text-sp-accent-fg hover:text-sp-accent-fg",
							title: "显示后面一页",
							onClick: _cache[2] || (_cache[2] = ($event) => page(1))
						}, " 后 " + toDisplayString(nextCount.value) + " 项 »(第 " + toDisplayString(from.value + children.value.length + 1) + " ~ " + toDisplayString(total.value) + " 项) ", 1)) : createCommentVNode("", true)
					])) : createCommentVNode("", true)])) : (openBlock(), createElementBlock("div", {
						key: 1,
						"data-node": __props.node,
						class: normalizeClass(["flex min-w-0 items-baseline gap-1 rounded py-0.5 hover:bg-sp-hover", isActive.value ? "sp-on-soft bg-sp-accent-soft ring-1 ring-inset ring-sp-accent/40" : ""]),
						title: "双击复制值",
						onDblclick: copyLeaf
					}, [
						label.value !== void 0 ? (openBlock(), createElementBlock("span", {
							key: 0,
							class: "shrink-0 font-mono text-xs text-sp-info",
							title: "双击复制属性名",
							onDblclick: withModifiers(copyKey, ["stop"])
						}, toDisplayString(label.value) + ":", 33)) : createCommentVNode("", true),
						createBaseVNode("span", { class: normalizeClass(["min-w-0 break-all font-mono text-xs", valueClass()]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(leaf.value.segs, (sg, j) => {
							return openBlock(), createElementBlock(Fragment, { key: j }, [sg.k >= 0 ? (openBlock(), createElementBlock("mark", {
								key: 0,
								class: normalizeClass(sg.k === __props.ctx.activeHit ? "rounded-[2px] bg-sp-accent-solid text-sp-on-accent" : "rounded-[2px] bg-sp-warn/35 text-sp-fg")
							}, toDisplayString(sg.t), 3)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(sg.t), 1)], 64))], 64);
						}), 128))], 2),
						leaf.value.overflow ? (openBlock(), createElementBlock("button", {
							key: 1,
							class: "shrink-0 text-[11px] whitespace-nowrap text-sp-accent-fg hover:underline",
							title: "展开全部",
							onClick: openLong,
							onDblclick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
						}, " 展开全部(" + toDisplayString(unref(fmtBytes)(leaf.value.raw.length - 2)) + ") ", 33)) : createCommentVNode("", true)
					], 42, _hoisted_8$2)),
					__props.depth === 0 && longStr.value ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: "fixed inset-0 z-[2147483647] flex items-center justify-center bg-sp-mask p-8",
						onClick: _cache[5] || (_cache[5] = withModifiers(($event) => longStr.value = null, ["self"]))
					}, [createBaseVNode("div", _hoisted_9$2, [createBaseVNode("div", _hoisted_10$2, [createBaseVNode("span", _hoisted_11$2, toDisplayString(label.value ?? "value") + " · 完整内容 " + toDisplayString(unref(fmtBytes)(longStr.value.length)), 1), createBaseVNode("div", _hoisted_12$2, [
						createBaseVNode("button", {
							class: "rounded-md px-2.5 py-1 text-xs text-sp-body hover:bg-sp-hover",
							onClick: copyLong
						}, "复制"),
						createBaseVNode("button", {
							class: "rounded-md px-2.5 py-1 text-xs text-sp-body hover:bg-sp-hover",
							onClick: downloadLong
						}, "下载"),
						createBaseVNode("button", {
							class: "rounded-md px-2.5 py-1 text-xs text-sp-muted hover:bg-sp-hover",
							onClick: _cache[4] || (_cache[4] = ($event) => longStr.value = null)
						}, "关闭")
					])]), createBaseVNode("pre", _hoisted_13$2, toDisplayString(longStr.value), 1)])])) : createCommentVNode("", true),
					__props.depth === 0 && toast.value ? (openBlock(), createElementBlock("div", _hoisted_14$2, toDisplayString(toast.value), 1)) : createCommentVNode("", true)
				], 512);
			};
		}
	});
	var _hoisted_1$3 = { class: "flex h-10 shrink-0 items-center gap-3 border-b border-sp-border px-4" };
	var _hoisted_2$3 = { class: "flex shrink-0 gap-0.5 rounded-md bg-sp-input/60 p-0.5 ring-1 ring-sp-border" };
	var _hoisted_3$2 = ["onClick"];
	var _hoisted_4$2 = ["title"];
	var _hoisted_5$2 = {
		key: 0,
		class: "h-3.5 w-3.5",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_6$2 = {
		key: 1,
		class: "h-3.5 w-3.5",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_7$2 = ["title"];
	var _hoisted_8$1 = {
		key: 0,
		class: "rounded bg-sp-bool/15 px-1.5 py-0.5 text-[10px] text-sp-bool"
	};
	var _hoisted_9$1 = { class: "flex shrink-0 items-center gap-1" };
	var _hoisted_10$1 = ["title", "disabled"];
	var _hoisted_11$1 = ["title", "disabled"];
	var _hoisted_12$1 = {
		key: 0,
		class: "h-3.5 w-3.5",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_13$1 = {
		key: 1,
		class: "h-3.5 w-3.5",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_14$1 = ["title", "disabled"];
	var _hoisted_15$1 = { class: "flex min-h-0 flex-1 flex-col" };
	var _hoisted_16$1 = {
		key: 2,
		class: "sp-scroll relative min-h-0 flex-1 overflow-auto p-4"
	};
	var _hoisted_17$1 = {
		key: 0,
		class: "py-8 text-center text-xs text-sp-faint"
	};
	var _hoisted_18$1 = {
		key: 1,
		class: "min-w-0"
	};
	var _hoisted_19 = {
		key: 0,
		class: "mb-3 rounded-lg bg-sp-info/10 px-3 py-2 font-mono text-[11px] text-sp-info ring-1 ring-sp-info/30"
	};
	var _hoisted_20 = {
		key: 2,
		class: "rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border"
	};
	var _hoisted_21 = { class: "text-xs text-sp-warn" };
	var _hoisted_22 = {
		key: 0,
		class: "mt-1 text-[11px] text-sp-faint"
	};
	var _hoisted_23 = {
		key: 1,
		class: "mt-1 text-[11px] text-sp-faint"
	};
	var _hoisted_24 = {
		key: 2,
		class: "mt-3 flex items-center gap-2 text-xs text-sp-muted"
	};
	var _hoisted_25 = { class: "font-mono text-sp-faint" };
	var _hoisted_26 = {
		key: 0,
		class: "py-8 text-center text-xs text-sp-faint"
	};
	var _hoisted_27 = {
		key: 0,
		class: "py-8 text-center text-xs text-sp-faint"
	};
	var _hoisted_28 = {
		key: 1,
		class: "p-4"
	};
	var _hoisted_29 = { class: "rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border" };
	var _hoisted_30 = { class: "text-xs text-sp-warn" };
	var _hoisted_31 = {
		key: 0,
		class: "py-8 text-center text-xs text-sp-faint"
	};
	var _hoisted_32 = {
		key: 1,
		class: "p-4"
	};
	var _hoisted_33 = { class: "rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border" };
	var _hoisted_34 = { class: "text-xs text-sp-warn" };
	var _hoisted_35 = {
		key: 6,
		class: "sp-scroll min-h-0 flex-1 overflow-auto p-4"
	};
	var _hoisted_36 = { class: "space-y-4" };
	var _hoisted_37 = { class: "space-y-1.5 rounded-lg bg-sp-elev p-3 font-mono text-xs ring-1 ring-sp-border" };
	var _hoisted_38 = { class: "break-all" };
	var _hoisted_39 = { class: "text-sp-body" };
	var _hoisted_40 = { class: "text-sp-body" };
	var _hoisted_41 = { class: "text-sp-body" };
	var _hoisted_42 = { class: "text-sp-body" };
	var _hoisted_43 = {
		key: 0,
		class: "break-all"
	};
	var _hoisted_44 = { class: "sp-scroll mt-1.5 max-h-72 overflow-auto rounded bg-sp-inset p-2 font-mono text-xs break-all whitespace-pre-wrap text-sp-body" };
	var _hoisted_45 = {
		key: 0,
		class: "mt-1 text-[11px] text-sp-warn"
	};
	var _hoisted_46 = {
		key: 1,
		class: "text-sp-body"
	};
	var _hoisted_47 = { class: "mb-1.5 text-[11px] font-semibold tracking-wider text-sp-faint uppercase" };
	var _hoisted_48 = { class: "overflow-hidden rounded-lg bg-sp-elev ring-1 ring-sp-border" };
	var _hoisted_49 = { class: "w-48 shrink-0 text-sp-info" };
	var _hoisted_50 = {
		key: 0,
		class: "px-3 py-2 text-xs text-sp-ghost"
	};
	var _hoisted_51 = { class: "mb-1.5 text-[11px] font-semibold tracking-wider text-sp-faint uppercase" };
	var _hoisted_52 = { class: "overflow-hidden rounded-lg bg-sp-elev ring-1 ring-sp-border" };
	var _hoisted_53 = { class: "w-48 shrink-0 text-sp-info" };
	var _hoisted_54 = {
		key: 0,
		class: "px-3 py-2 text-xs text-sp-ghost"
	};
	var _hoisted_55 = {
		key: 1,
		class: "flex h-full items-center justify-center"
	};
	var PARSE_LIMIT = 2097152;
	var PRETTY_REQ_LIMIT = 204800;
	var RecordDetail_default = defineComponent({
		__name: "RecordDetail",
		setup(__props) {
			const tab = ref("JSON");
			const fullBody = ref("");
			const fullBytes = shallowRef(null);
			const loadingBody = ref(false);
			const copied = ref(false);
			const record = computed(() => {
				store.selectedVersion;
				return getRecord(store.selectedId);
			});
			const isBinary = computed(() => !!record.value?.binary);
			const tabs = computed(() => isBinary.value ? [
				{
					id: "Protobuf",
					label: "Protobuf"
				},
				{
					id: "Hex",
					label: "Hex"
				},
				{
					id: "Headers",
					label: "Headers"
				}
			] : [
				{
					id: "JSON",
					label: "JSON 树"
				},
				{
					id: "Raw",
					label: "Raw"
				},
				{
					id: "Headers",
					label: "Headers"
				}
			]);
			const hasBody = computed(() => isBinary.value ? !!fullBytes.value : !!fullBody.value);
			const EMPTY_BYTES = new Uint8Array(0);
			const hexBytes = computed(() => fullBytes.value ?? EMPTY_BYTES);
			const idx = shallowRef(null);
			const idxError = ref("");
			const nonJson = ref(false);
			const building = ref(false);
			const buildProgress = ref(0);
			const buildMs = ref(0);
			const treeRef = ref(null);
			let buildCtl = null;
			function isJsonLike(ctype, body) {
				if (ctype.toLowerCase().includes("json")) return true;
				const head = body.slice(0, 100).trimStart();
				return head.startsWith("{") || head.startsWith("[");
			}
			const scopeFilter = ref(null);
			const treeCtx = ref(null);
			const search = useBodySearch(fullBody, () => record.value?.id, scopeFilter, computed(() => (tab.value === "JSON" || tab.value === "Raw") && !!record.value && !!fullBody.value && !loadingBody.value));
			watch(() => record.value?.id, async (id) => {
				buildCtl?.abort();
				fullBody.value = "";
				fullBytes.value = null;
				resetIndex();
				if (id == null) return;
				const rec = record.value;
				if (rec?.binary) {
					if (tab.value !== "Protobuf" && tab.value !== "Hex" && tab.value !== "Headers") tab.value = "Protobuf";
					let bytes = getBodyBytes(id);
					if (!bytes && settings.persist) {
						loadingBody.value = true;
						const saved = await db.get(id);
						loadingBody.value = false;
						const decoded = saved?.bodyB64 ? base64ToBytes(saved.bodyB64) : null;
						bytes = decoded && decoded.byteLength > 0 ? decoded : null;
					}
					fullBytes.value = bytes;
					if (!bytes) idxError.value = "该二进制响应体的原始字节不可用:可能已被页面转移(transfer)给 Worker、超出 32MB 缓存被淘汰,或未被持久化;重新请求一次即可查看";
					return;
				}
				if (tab.value === "Protobuf" || tab.value === "Hex") tab.value = "JSON";
				let body = getBody(id) ?? rec?.body ?? "";
				if (!body && settings.persist) {
					loadingBody.value = true;
					body = (await db.get(id))?.body ?? "";
					loadingBody.value = false;
				}
				fullBody.value = body;
				if (!body && (rec?.size ?? 0) > 0) {
					idxError.value = "该响应体已不在内存缓存中(超出 32MB 预算被淘汰),且未持久化到 IndexedDB,无法读取详情;可开启持久化后重新请求";
					return;
				}
				if (body && !isJsonLike(record.value?.contentType ?? "", body)) {
					const ct = record.value?.contentType || "";
					nonJson.value = true;
					idxError.value = ct ? `响应类型为 ${ct},非 JSON 数据` : "响应未声明 content-type,内容非 JSON";
					if (tab.value === "JSON") tab.value = "Raw";
					return;
				}
				if (body && body.length <= PARSE_LIMIT) buildIndex();
			}, { immediate: true });
			function resetIndex() {
				idx.value = null;
				idxError.value = "";
				nonJson.value = false;
				building.value = false;
				buildProgress.value = 0;
				buildMs.value = 0;
				scopeFilter.value = null;
				treeCtx.value = null;
			}
			async function buildIndex() {
				const body = fullBody.value;
				if (!body || building.value || idx.value) return;
				buildCtl?.abort();
				buildCtl = new AbortController();
				const ctl = buildCtl;
				building.value = true;
				buildProgress.value = 0;
				idxError.value = "";
				const t0 = performance.now();
				try {
					const r = await buildIndexAnywhere(body, {
						signal: ctl.signal,
						onProgress: (done, total) => {
							if (!ctl.signal.aborted) buildProgress.value = total ? done / total : 1;
						}
					});
					if (ctl.signal.aborted) return;
					idx.value = r;
					buildMs.value = Math.round(performance.now() - t0);
					scopeFilter.value = makeScopeFilter(r);
					treeCtx.value = {
						idx: markRaw(r),
						text: body,
						hits: search.s.offsets,
						lens: search.s.lens,
						expanded: new Set(),
						collapsed: new Set(),
						winFrom: new Map(),
						subtreeHits: new Map(),
						activeNode: -1,
						activeHit: -1,
						rootEl: null,
						countCache: new Map()
					};
				} catch (e) {
					if (e instanceof ScanAbortedError) return;
					idxError.value = e instanceof JsonIndexError ? `JSON 解析失败:${e.message}` : `JSON 解析失败:${e instanceof Error ? e.message : String(e)}`;
				} finally {
					if (!ctl.signal.aborted) building.value = false;
				}
			}
			const sizeLabel = computed(() => fmtBytes(record.value?.size ?? fullBody.value.length));
			watch(() => [search.s.offsets, idx.value], () => {
				const ix = idx.value;
				const ctx = treeCtx.value;
				if (!ix || !ctx) return;
				const m = new Map();
				for (const off of search.s.offsets) for (let n = nodeAt(ix, off); n !== -1; n = ix.parents[n]) m.set(n, (m.get(n) ?? 0) + 1);
				ctx.subtreeHits = m;
				ctx.activeHit = search.s.active;
				ctx.activeNode = search.s.active >= 0 ? nodeAt(ix, search.s.offsets[search.s.active]) : -1;
			});
			watch(() => [
				search.s.active,
				tab.value,
				treeCtx.value
			], async () => {
				if (tab.value !== "JSON" || search.s.active < 0 || !idx.value || !treeCtx.value) return;
				await nextTick();
				await treeRef.value?.reveal(nodeAt(idx.value, search.s.offsets[search.s.active]));
			});
			async function locateInTree(i) {
				search.s.active = i;
				tab.value = "JSON";
				if (!idx.value) await buildIndex();
			}
			function onKeydown(e) {
				if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "f") {
					e.preventDefault();
					if ((tab.value === "JSON" || tab.value === "Raw") && fullBody.value) search.open();
				}
			}
			function binaryExt(ctype, url) {
				const ct = ctype.toLowerCase();
				if (ct.includes("protobuf") || ct.includes("vector-tile") || /\/\d+\/\d+\/\d+(?:\?|$)/.test(url)) return ".pbf";
				if (ct.includes("png")) return ".png";
				if (ct.includes("jpeg") || ct.includes("jpg")) return ".jpg";
				if (ct.includes("gif")) return ".gif";
				if (ct.includes("webp")) return ".webp";
				if (ct.includes("svg")) return ".svg";
				if (ct.includes("wasm")) return ".wasm";
				if (ct.includes("pdf")) return ".pdf";
				if (ct.includes("zip")) return ".zip";
				return ".bin";
			}
			async function copyBody() {
				if (isBinary.value) {
					const bytes = fullBytes.value;
					if (!bytes) return;
					copied.value = await copyText(bytesToBase64(bytes));
					setTimeout(() => copied.value = false, 1200);
					return;
				}
				if (!fullBody.value) return;
				copied.value = await copyText(fullBody.value);
				setTimeout(() => copied.value = false, 1200);
			}
			function downloadBody() {
				const rec = record.value;
				if (!rec) return;
				const base = safeFileName(rec.url.split("/").pop()?.split("?")[0] || "response", "response");
				if (rec.binary) {
					const bytes = fullBytes.value;
					if (!bytes) return;
					const ext = binaryExt(rec.contentType, rec.url);
					downloadBytes(base.endsWith(ext) ? base : `${base}${ext}`, bytes, rec.contentType || "application/octet-stream");
					return;
				}
				if (!fullBody.value) return;
				downloadText(base.endsWith(".json") ? base : `${base}.json`, fullBody.value);
			}
			function headerMasked(h) {
				return isSensitiveHeader(h.name) && !settings.showSecrets;
			}
			const prettyReqBody = computed(() => {
				const raw = record.value?.reqBody ?? "";
				if (!raw || raw.length > PRETTY_REQ_LIMIT) return null;
				try {
					return JSON.stringify(JSON.parse(raw), null, 2);
				} catch {
					return null;
				}
			});
			const prettyReqTruncated = computed(() => (prettyReqBody.value?.length ?? 0) > PRETTY_REQ_LIMIT);
			function downloadRecord() {
				const rec = record.value;
				if (!rec) return;
				const body = rec.binary ? `(二进制响应,${rec.size} 字节;原始内容请用顶栏「下载响应体」获取)` : fullBody.value;
				downloadText(`record-${rec.id}.json`, JSON.stringify({
					...rec,
					body
				}, null, 2));
			}
			return (_ctx, _cache) => {
				return record.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "flex h-full min-h-0 flex-col outline-none",
					tabindex: "-1",
					onKeydown
				}, [createBaseVNode("div", _hoisted_1$3, [
					createBaseVNode("div", _hoisted_2$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (t) => {
						return openBlock(), createElementBlock("button", {
							key: t.id,
							class: normalizeClass(["rounded px-2.5 py-1 text-xs whitespace-nowrap transition-colors", tab.value === t.id ? "bg-sp-accent-soft text-sp-accent-fg" : "text-sp-muted hover:text-sp-fg"]),
							onClick: ($event) => tab.value = t.id
						}, toDisplayString(t.label), 11, _hoisted_3$2);
					}), 128))]),
					tab.value === "Headers" ? (openBlock(), createElementBlock("button", {
						key: 0,
						title: unref(settings).showSecrets ? "隐藏敏感头(仅当前视图生效)" : "显示敏感头明文(仅当前视图,数据来自内存,未落库)",
						class: normalizeClass(["flex h-7 w-7 items-center justify-center rounded-md transition-colors", unref(settings).showSecrets ? "text-sp-warn hover:bg-sp-hover" : "text-sp-muted hover:bg-sp-hover hover:text-sp-fg"]),
						onClick: _cache[0] || (_cache[0] = ($event) => unref(settings).showSecrets = !unref(settings).showSecrets)
					}, [unref(settings).showSecrets ? (openBlock(), createElementBlock("svg", _hoisted_5$2, [..._cache[4] || (_cache[4] = [createBaseVNode("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }, null, -1), createBaseVNode("circle", {
						cx: "12",
						cy: "12",
						r: "3"
					}, null, -1)])])) : (openBlock(), createElementBlock("svg", _hoisted_6$2, [..._cache[5] || (_cache[5] = [
						createBaseVNode("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }, null, -1),
						createBaseVNode("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }, null, -1),
						createBaseVNode("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }, null, -1),
						createBaseVNode("line", {
							x1: "2",
							x2: "22",
							y1: "2",
							y2: "22"
						}, null, -1)
					])]))], 10, _hoisted_4$2)) : createCommentVNode("", true),
					createBaseVNode("span", {
						class: "ml-auto min-w-0 truncate font-mono text-[11px] text-sp-faint",
						title: record.value.contentType
					}, [isBinary.value ? (openBlock(), createElementBlock("span", _hoisted_8$1, "二进制")) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(sizeLabel.value) + " · " + toDisplayString(record.value.contentType || "(无 content-type)"), 1)], 8, _hoisted_7$2),
					createBaseVNode("div", _hoisted_9$1, [
						tab.value === "JSON" || tab.value === "Raw" ? (openBlock(), createElementBlock("button", {
							key: 0,
							title: !fullBody.value ? "响应体为空,无可搜索内容" : unref(search).s.open ? "关闭搜索(Esc)" : "搜索响应体(Ctrl+F)",
							class: normalizeClass(["flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-40", unref(search).s.open ? "bg-sp-accent-soft text-sp-accent-fg" : "text-sp-muted enabled:hover:bg-sp-hover enabled:hover:text-sp-fg"]),
							disabled: !fullBody.value,
							onClick: _cache[1] || (_cache[1] = ($event) => unref(search).s.open ? unref(search).close() : unref(search).open())
						}, [..._cache[6] || (_cache[6] = [createBaseVNode("svg", {
							class: "h-3.5 w-3.5",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [createBaseVNode("circle", {
							cx: "11",
							cy: "11",
							r: "8"
						}), createBaseVNode("path", { d: "m21 21-4.3-4.3" })], -1)])], 10, _hoisted_10$1)) : createCommentVNode("", true),
						createBaseVNode("button", {
							title: !hasBody.value ? "响应体为空,无可复制内容" : copied.value ? "已复制" : isBinary.value ? "复制响应体(base64)" : "复制响应体",
							class: normalizeClass(["flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-40", copied.value ? "text-sp-ok" : "text-sp-muted enabled:hover:bg-sp-hover enabled:hover:text-sp-fg"]),
							disabled: !hasBody.value,
							onClick: copyBody
						}, [copied.value ? (openBlock(), createElementBlock("svg", _hoisted_12$1, [..._cache[7] || (_cache[7] = [createBaseVNode("path", { d: "M20 6 9 17l-5-5" }, null, -1)])])) : (openBlock(), createElementBlock("svg", _hoisted_13$1, [..._cache[8] || (_cache[8] = [createBaseVNode("rect", {
							width: "14",
							height: "14",
							x: "8",
							y: "8",
							rx: "2"
						}, null, -1), createBaseVNode("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1)])]))], 10, _hoisted_11$1),
						createBaseVNode("button", {
							title: !hasBody.value ? "响应体为空,无可下载内容;需要完整信息请用右侧「导出整条记录」" : isBinary.value ? "下载响应体原始文件" : "下载响应体文件",
							class: "flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-sp-hover enabled:hover:text-sp-fg",
							disabled: !hasBody.value,
							onClick: downloadBody
						}, [..._cache[9] || (_cache[9] = [createBaseVNode("svg", {
							class: "h-3.5 w-3.5",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [
							createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
							createBaseVNode("polyline", { points: "7 10 12 15 17 10" }),
							createBaseVNode("line", {
								x1: "12",
								x2: "12",
								y1: "15",
								y2: "3"
							})
						], -1)])], 8, _hoisted_14$1),
						createBaseVNode("button", {
							title: "导出整条记录",
							class: "flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg",
							onClick: downloadRecord
						}, [..._cache[10] || (_cache[10] = [createBaseVNode("svg", {
							class: "h-3.5 w-3.5",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [createBaseVNode("path", { d: "M5 12h14" }), createBaseVNode("path", { d: "m12 5 7 7-7 7" })], -1)])])
					])
				]), createBaseVNode("div", _hoisted_15$1, [
					unref(search).s.open && (tab.value === "JSON" || tab.value === "Raw") ? (openBlock(), createBlock(BodySearch_default, {
						key: 0,
						s: unref(search).s,
						total: unref(search).total.value,
						"can-scope": unref(search).canScope.value,
						onNext: unref(search).next,
						onPrev: unref(search).prev,
						onClose: unref(search).close
					}, null, 8, [
						"s",
						"total",
						"can-scope",
						"onNext",
						"onPrev",
						"onClose"
					])) : createCommentVNode("", true),
					unref(search).s.open && unref(search).s.showList && idx.value && unref(search).s.offsets.length ? (openBlock(), createBlock(HitList_default, {
						key: 1,
						idx: idx.value,
						text: fullBody.value,
						hits: unref(search).s.offsets,
						lens: unref(search).s.lens,
						active: unref(search).s.active,
						onSelect: _cache[2] || (_cache[2] = ($event) => unref(search).s.active = $event),
						onLocate: locateInTree
					}, null, 8, [
						"idx",
						"text",
						"hits",
						"lens",
						"active"
					])) : createCommentVNode("", true),
					tab.value === "JSON" ? (openBlock(), createElementBlock("div", _hoisted_16$1, [loadingBody.value ? (openBlock(), createElementBlock("div", _hoisted_17$1, "正在从 IndexedDB 读取完整响应体…")) : treeCtx.value ? (openBlock(), createElementBlock("div", _hoisted_18$1, [fullBody.value.length > PARSE_LIMIT ? (openBlock(), createElementBlock("div", _hoisted_19, " 超大响应体索引树:" + toDisplayString(sizeLabel.value) + " · " + toDisplayString(treeCtx.value.idx.count) + " 节点 · 构建 " + toDisplayString(buildMs.value) + "ms(只记偏移不解析对象,单层最多 300 项分批渲染) ", 1)) : createCommentVNode("", true), createVNode(JsonIndexTree_default, {
						ref_key: "treeRef",
						ref: treeRef,
						ctx: treeCtx.value,
						node: 0,
						depth: 0
					}, null, 8, ["ctx"])])) : (openBlock(), createElementBlock("div", _hoisted_20, [
						createBaseVNode("p", _hoisted_21, toDisplayString(idxError.value || (building.value ? "" : "响应体为空")), 1),
						nonJson.value ? (openBlock(), createElementBlock("p", _hoisted_22, "已按非 JSON 响应处理,可在 Raw / Headers 查看原始内容")) : !idxError.value && fullBody.value ? (openBlock(), createElementBlock("p", _hoisted_23, " 响应体超过 " + toDisplayString(unref(fmtBytes)(PARSE_LIMIT)) + ",未自动构建 JSON 索引树;搜索响应体不受此限制,无需建树即可搜(Ctrl+F) ", 1)) : createCommentVNode("", true),
						building.value ? (openBlock(), createElementBlock("div", _hoisted_24, [createBaseVNode("span", null, "正在构建索引," + toDisplayString(sizeLabel.value) + " 体量约需 1~2 秒…", 1), createBaseVNode("span", _hoisted_25, toDisplayString(Math.round(buildProgress.value * 100)) + "%", 1)])) : nonJson.value ? (openBlock(), createElementBlock("button", {
							key: 3,
							class: "mt-3 rounded-md bg-sp-accent-solid px-3 py-1.5 text-xs text-sp-on-accent transition-colors hover:opacity-90",
							onClick: _cache[3] || (_cache[3] = ($event) => tab.value = "Raw")
						}, " 切换到 Raw 查看 ")) : !idxError.value && fullBody.value ? (openBlock(), createElementBlock("button", {
							key: 4,
							class: "mt-3 rounded-md bg-sp-accent-solid px-3 py-1.5 text-xs text-sp-on-accent transition-colors hover:opacity-90",
							onClick: buildIndex
						}, " 构建 JSON 索引树(" + toDisplayString(sizeLabel.value) + ") ", 1)) : createCommentVNode("", true)
					]))])) : tab.value === "Raw" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [loadingBody.value ? (openBlock(), createElementBlock("div", _hoisted_26, "正在从 IndexedDB 读取完整响应体…")) : (openBlock(), createBlock(RawView_default, {
						key: 1,
						text: fullBody.value,
						hits: unref(search).s.offsets,
						lens: unref(search).s.lens,
						active: unref(search).s.active
					}, null, 8, [
						"text",
						"hits",
						"lens",
						"active"
					]))], 64)) : tab.value === "Protobuf" ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [loadingBody.value ? (openBlock(), createElementBlock("div", _hoisted_27, "正在从 IndexedDB 读取完整响应体…")) : !fullBytes.value ? (openBlock(), createElementBlock("div", _hoisted_28, [createBaseVNode("div", _hoisted_29, [createBaseVNode("p", _hoisted_30, toDisplayString(idxError.value || "响应体为空或已不在内存缓存中"), 1), _cache[11] || (_cache[11] = createBaseVNode("p", { class: "mt-1 text-[11px] text-sp-faint" }, " 二进制原始字节保存在内存缓存(32MB 预算)中;开启「持久化」后刷新页面也能从 IndexedDB 重新读取。 ", -1))])])) : (openBlock(), createBlock(ProtoView_default, {
						key: 2,
						bytes: fullBytes.value,
						url: record.value.url,
						class: "min-h-0 flex-1"
					}, null, 8, ["bytes", "url"]))], 64)) : tab.value === "Hex" ? (openBlock(), createElementBlock(Fragment, { key: 5 }, [loadingBody.value ? (openBlock(), createElementBlock("div", _hoisted_31, "正在从 IndexedDB 读取完整响应体…")) : !fullBytes.value ? (openBlock(), createElementBlock("div", _hoisted_32, [createBaseVNode("div", _hoisted_33, [createBaseVNode("p", _hoisted_34, toDisplayString(idxError.value || "响应体为空或已不在内存缓存中"), 1)])])) : (openBlock(), createBlock(HexView_default, {
						key: 2,
						bytes: hexBytes.value
					}, null, 8, ["bytes"]))], 64)) : (openBlock(), createElementBlock("div", _hoisted_35, [createBaseVNode("div", _hoisted_36, [
						createBaseVNode("section", null, [_cache[17] || (_cache[17] = createBaseVNode("h3", { class: "mb-1.5 text-[11px] font-semibold tracking-wider text-sp-faint uppercase" }, "请求", -1)), createBaseVNode("div", _hoisted_37, [
							createBaseVNode("div", _hoisted_38, [_cache[12] || (_cache[12] = createBaseVNode("span", { class: "text-sp-faint" }, "URL:", -1)), createBaseVNode("span", _hoisted_39, toDisplayString(record.value.url), 1)]),
							createBaseVNode("div", null, [
								_cache[13] || (_cache[13] = createBaseVNode("span", { class: "text-sp-faint" }, "方法:", -1)),
								createBaseVNode("span", _hoisted_40, toDisplayString(record.value.method), 1),
								_cache[14] || (_cache[14] = createBaseVNode("span", { class: "ml-3 text-sp-faint" }, "来源:", -1)),
								createBaseVNode("span", _hoisted_41, toDisplayString(record.value.source), 1),
								_cache[15] || (_cache[15] = createBaseVNode("span", { class: "ml-3 text-sp-faint" }, "耗时:", -1)),
								createBaseVNode("span", _hoisted_42, toDisplayString(record.value.duration) + "ms", 1)
							]),
							record.value.reqBody ? (openBlock(), createElementBlock("div", _hoisted_43, [_cache[16] || (_cache[16] = createBaseVNode("span", { class: "text-sp-faint" }, "请求体:", -1)), prettyReqBody.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("pre", _hoisted_44, toDisplayString(prettyReqBody.value.slice(0, PRETTY_REQ_LIMIT)), 1), prettyReqTruncated.value ? (openBlock(), createElementBlock("div", _hoisted_45, "请求体较大,格式化后仅渲染前 " + toDisplayString(unref(fmtBytes)(PRETTY_REQ_LIMIT)) + ",完整内容请用顶栏「导出整条记录」", 1)) : createCommentVNode("", true)], 64)) : (openBlock(), createElementBlock("span", _hoisted_46, toDisplayString(record.value.reqBody.slice(0, 2e3)), 1))])) : createCommentVNode("", true)
						])]),
						createBaseVNode("section", null, [createBaseVNode("h3", _hoisted_47, "响应头(" + toDisplayString(record.value.resHeaders.length) + ")", 1), createBaseVNode("div", _hoisted_48, [(openBlock(true), createElementBlock(Fragment, null, renderList(record.value.resHeaders, (h) => {
							return openBlock(), createElementBlock("div", {
								key: h.name,
								class: "flex gap-3 border-b border-sp-line px-3 py-1.5 font-mono text-xs last:border-b-0"
							}, [createBaseVNode("span", _hoisted_49, toDisplayString(h.name), 1), createBaseVNode("span", { class: normalizeClass(["min-w-0 break-all", headerMasked(h) ? "text-sp-warn/80" : "text-sp-muted"]) }, toDisplayString(headerMasked(h) ? unref(MASK) : h.value), 3)]);
						}), 128)), !record.value.resHeaders.length ? (openBlock(), createElementBlock("div", _hoisted_50, "(无)")) : createCommentVNode("", true)])]),
						createBaseVNode("section", null, [createBaseVNode("h3", _hoisted_51, "请求头(" + toDisplayString(record.value.reqHeaders.length) + ")", 1), createBaseVNode("div", _hoisted_52, [(openBlock(true), createElementBlock(Fragment, null, renderList(record.value.reqHeaders, (h) => {
							return openBlock(), createElementBlock("div", {
								key: h.name,
								class: "flex gap-3 border-b border-sp-line px-3 py-1.5 font-mono text-xs last:border-b-0"
							}, [createBaseVNode("span", _hoisted_53, toDisplayString(h.name), 1), createBaseVNode("span", { class: normalizeClass(["min-w-0 break-all", headerMasked(h) ? "text-sp-warn/80" : "text-sp-muted"]) }, toDisplayString(headerMasked(h) ? unref(MASK) : h.value), 3)]);
						}), 128)), !record.value.reqHeaders.length ? (openBlock(), createElementBlock("div", _hoisted_54, "(无)")) : createCommentVNode("", true)])])
					])]))
				])], 32)) : (openBlock(), createElementBlock("div", _hoisted_55, [..._cache[18] || (_cache[18] = [createBaseVNode("div", { class: "text-center" }, [createBaseVNode("svg", {
					class: "mx-auto h-10 w-10 text-sp-ghost",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, [createBaseVNode("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })]), createBaseVNode("p", { class: "mt-3 text-xs text-sp-ghost" }, "在左侧选择一条记录查看详情")], -1)])]));
			};
		}
	});
	var _hoisted_1$2 = { class: "relative shrink-0" };
	var _hoisted_2$2 = { class: "grid grid-cols-3 gap-1" };
	var _hoisted_3$1 = ["onClick"];
	var _hoisted_4$1 = {
		class: "h-3.5 w-3.5",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_5$1 = {
		key: 0,
		d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
	};
	var _hoisted_6$1 = { class: "flex items-center gap-2 px-1 pb-0.5" };
	var _hoisted_7$1 = ["title", "onClick"];
	var ThemeMenu_default = defineComponent({
		__name: "ThemeMenu",
		setup(__props) {
			const open = ref(false);
			const MODE_LABEL = {
				dark: "深色",
				light: "浅色",
				auto: "跟随系统"
			};
			const ACCENT_COLOR = {
				blue: "#3b82f6",
				violet: "#8b5cf6",
				teal: "#14b8a6",
				orange: "#f97316"
			};
			const ACCENT_LABEL = {
				blue: "蓝",
				violet: "紫",
				teal: "青",
				orange: "橙"
			};
			function pickMode(m) {
				settings.mode = m;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$2, [createBaseVNode("button", {
					title: "主题:外观与强调色",
					class: normalizeClass(["flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors", open.value ? "bg-sp-hover text-sp-fg" : "text-sp-muted hover:bg-sp-hover hover:text-sp-fg"]),
					onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value)
				}, [..._cache[3] || (_cache[3] = [createStaticVNode("<svg class=\"h-4 w-4\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"></circle><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"></path></svg>", 1)])], 2), open.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", {
					class: "fixed inset-0 z-10",
					onClick: _cache[1] || (_cache[1] = ($event) => open.value = false)
				}), createBaseVNode("div", {
					class: "absolute top-full right-0 z-20 mt-1.5 w-44 rounded-lg border border-sp-border bg-sp-elev p-2 shadow-xl",
					onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
				}, [
					_cache[8] || (_cache[8] = createBaseVNode("div", { class: "mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-sp-faint uppercase" }, "外观", -1)),
					createBaseVNode("div", _hoisted_2$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(THEME_MODES), (m) => {
						return openBlock(), createElementBlock("button", {
							key: m,
							class: normalizeClass(["flex cursor-pointer flex-col items-center gap-1 rounded-md px-1 py-1.5 text-[10px] transition-colors", unref(settings).mode === m ? "bg-sp-accent-soft text-sp-accent-fg" : "text-sp-muted hover:bg-sp-hover hover:text-sp-fg"]),
							onClick: ($event) => pickMode(m)
						}, [(openBlock(), createElementBlock("svg", _hoisted_4$1, [m === "dark" ? (openBlock(), createElementBlock("path", _hoisted_5$1)) : m === "light" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[4] || (_cache[4] = createStaticVNode("<circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path>", 9))], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
							_cache[5] || (_cache[5] = createBaseVNode("rect", {
								width: "20",
								height: "14",
								x: "2",
								y: "3",
								rx: "2"
							}, null, -1)),
							_cache[6] || (_cache[6] = createBaseVNode("line", {
								x1: "8",
								x2: "16",
								y1: "21",
								y2: "21"
							}, null, -1)),
							_cache[7] || (_cache[7] = createBaseVNode("line", {
								x1: "12",
								x2: "12",
								y1: "17",
								y2: "21"
							}, null, -1))
						], 64))])), createTextVNode(" " + toDisplayString(MODE_LABEL[m]), 1)], 10, _hoisted_3$1);
					}), 128))]),
					_cache[9] || (_cache[9] = createBaseVNode("div", { class: "mt-2.5 mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-sp-faint uppercase" }, "强调色", -1)),
					createBaseVNode("div", _hoisted_6$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(THEME_ACCENTS), (a) => {
						return openBlock(), createElementBlock("button", {
							key: a,
							title: `强调色:${ACCENT_LABEL[a]}`,
							class: normalizeClass(["h-5 w-5 cursor-pointer rounded-full ring-2 ring-offset-2 ring-offset-sp-elev transition-transform hover:scale-110", unref(settings).accent === a ? "ring-sp-fg" : "ring-transparent"]),
							style: normalizeStyle({ background: ACCENT_COLOR[a] }),
							onClick: ($event) => unref(settings).accent = a
						}, null, 14, _hoisted_7$1);
					}), 128))])
				])], 64)) : createCommentVNode("", true)]);
			};
		}
	});
	var depth = 0;
	var saved = null;
	function readDecl(el, prop) {
		return {
			value: el.style.getPropertyValue(prop),
			priority: el.style.getPropertyPriority(prop)
		};
	}
	function writeDecl(el, prop, snap) {
		if (snap.value) el.style.setProperty(prop, snap.value, snap.priority);
		else el.style.removeProperty(prop);
	}
	function lockPageScroll() {
		depth += 1;
		if (depth > 1) return;
		const html = document.documentElement;
		const body = document.body;
		const gap = Math.max(0, window.innerWidth - html.clientWidth);
		saved = {
			htmlOverflow: readDecl(html, "overflow"),
			htmlPaddingRight: readDecl(html, "padding-right"),
			bodyOverflow: body ? readDecl(body, "overflow") : null
		};
		html.style.setProperty("overflow", "hidden", "important");
		if (gap > 0) {
			const basePad = parseFloat(getComputedStyle(html).paddingRight) || 0;
			html.style.setProperty("padding-right", `${basePad + gap}px`, "important");
		}
		body?.style.setProperty("overflow", "hidden", "important");
	}
	function unlockPageScroll() {
		depth = Math.max(0, depth - 1);
		if (depth > 0 || !saved) return;
		const snap = saved;
		saved = null;
		const html = document.documentElement;
		writeDecl(html, "overflow", snap.htmlOverflow);
		writeDecl(html, "padding-right", snap.htmlPaddingRight);
		if (document.body && snap.bodyOverflow) writeDecl(document.body, "overflow", snap.bodyOverflow);
	}
	var _hoisted_1$1 = { class: "flex min-h-12 shrink-0 flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-sp-border bg-sp-elev/60 px-4 py-1.5" };
	var _hoisted_2$1 = { class: "flex shrink-0 items-center gap-2" };
	var _hoisted_3 = ["src"];
	var _hoisted_4 = { class: "text-xs font-normal text-sp-faint" };
	var _hoisted_5 = { class: "flex h-8 min-w-[150px] max-w-md flex-1 items-center gap-2 rounded-md bg-sp-input/80 pr-3 pl-2.5 ring-1 ring-sp-border transition-colors focus-within:ring-sp-accent/60" };
	var _hoisted_6 = ["placeholder"];
	var _hoisted_7 = ["title"];
	var _hoisted_8 = ["title"];
	var _hoisted_9 = ["value"];
	var _hoisted_10 = ["title"];
	var _hoisted_11 = ["title"];
	var _hoisted_12 = { class: "ml-auto flex shrink-0 items-center gap-1" };
	var _hoisted_13 = ["disabled"];
	var _hoisted_14 = ["disabled"];
	var _hoisted_15 = ["title"];
	var _hoisted_16 = {
		key: 1,
		class: "flex h-8 shrink-0 items-center gap-2 border-b border-sp-warn/20 bg-sp-warn/10 px-4 text-[11px] text-sp-warn"
	};
	var _hoisted_17 = { class: "flex min-h-0 flex-1" };
	var _hoisted_18 = { class: "min-w-0 flex-1" };
	var MIN_PANEL_WIDTH = 560;
	var EXPORT_MAX = 500;
	var Panel_default = defineComponent({
		__name: "Panel",
		props: { popout: { type: Boolean } },
		emits: [
			"popout",
			"dock",
			"close"
		],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const locksPageScroll = !props.popout;
			onMounted(() => {
				if (locksPageScroll) lockPageScroll();
				window.addEventListener("resize", onWinResize);
			});
			onBeforeUnmount(() => {
				if (locksPageScroll) unlockPageScroll();
				window.removeEventListener("resize", onWinResize);
			});
			const vw = ref(window.innerWidth);
			function onWinResize() {
				vw.value = window.innerWidth;
			}
			const maxPanelWidth = computed(() => Math.round(vw.value * .96));
			const dragWidth = ref(null);
			const resizing = ref(false);
			const panelWidth = computed(() => {
				const w = dragWidth.value ?? settings.panelWidth;
				return Math.min(Math.max(w, MIN_PANEL_WIDTH), maxPanelWidth.value);
			});
			let dragStartX = 0;
			let dragStartW = 0;
			let dragPointer = -1;
			function onResizeDown(e) {
				if (props.popout) return;
				e.preventDefault();
				resizing.value = true;
				dragStartX = e.clientX;
				dragStartW = panelWidth.value;
				dragPointer = e.pointerId;
				e.currentTarget.setPointerCapture(e.pointerId);
			}
			function onResizeMove(e) {
				if (!resizing.value) return;
				dragWidth.value = Math.min(Math.max(dragStartW + (dragStartX - e.clientX), MIN_PANEL_WIDTH), maxPanelWidth.value);
			}
			function onResizeUp(e) {
				if (!resizing.value) return;
				resizing.value = false;
				if (dragWidth.value != null) settings.panelWidth = dragWidth.value;
				dragWidth.value = null;
				e.currentTarget.releasePointerCapture?.(dragPointer);
			}
			function onResizeDblClick() {
				const full = maxPanelWidth.value;
				settings.panelWidth = panelWidth.value >= full - 8 ? 840 : full;
			}
			function matchStatus(status, f) {
				switch (f) {
					case "2xx": return status >= 200 && status < 300;
					case "3xx": return status >= 300 && status < 400;
					case "4xx": return status >= 400 && status < 500;
					case "5xx": return status >= 500;
					case "err": return !status;
					default: return true;
				}
			}
			const { state: globalState, hits: globalHits } = useGlobalSearch();
			const scanPct = computed(() => globalState.total ? Math.round(globalState.scanned / globalState.total * 100) : 0);
			const filtered = computed(() => {
				const mf = store.methodFilter;
				const sf = store.statusFilter;
				const base = store.records.filter((r) => {
					if (mf && r.method !== mf) return false;
					if (sf && !matchStatus(r.status, sf)) return false;
					return true;
				});
				if (store.contentSearch) {
					if (!store.filter.trim()) return base;
					if (globalState.scanning) return base;
					return base.filter((r) => globalHits.value.has(r.id));
				}
				const q = store.filter.trim().toLowerCase();
				if (!q) return base;
				return base.filter((r) => r.url.toLowerCase().includes(q) || r.method.toLowerCase().includes(q) || String(r.status).includes(q));
			});
			function onSelectRecord(id) {
				selectRecord(id);
				const q = store.filter.trim();
				if (store.contentSearch && q) requestBodySearch(q);
			}
			function onKeydown(e) {
				if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "f") {
					e.preventDefault();
					requestBodySearch();
				}
			}
			const methodOptions = computed(() => [...new Set(store.records.map((r) => r.method))].sort());
			function onClose() {
				if (props.popout) emit("close");
				else store.open = false;
			}
			async function exportAll() {
				let records = (settings.persist ? await db.all() : null) ?? store.records;
				const truncated = records.length > EXPORT_MAX;
				if (truncated) records = records.slice(-500);
				downloadText(`sniffer-records-${Date.now()}.json`, JSON.stringify({
					exportedAt: new Date().toISOString(),
					count: records.length,
					truncated,
					sensitiveHeadersMasked: true,
					records: records.map((r) => {
						const copy = maskRecordHeaders(r);
						delete copy.bodyB64;
						return {
							...copy,
							body: r.binary ? `(二进制响应,${r.size} 字节,导出不含原始内容;可在面板详情页下载)` : r.body || getBody(r.id) || ""
						};
					})
				}, null, 2));
			}
			async function clearRecords() {
				clearAll();
				await db.clear();
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", mergeProps(unref(themeAttrs), {
					class: ["sp-root flex flex-col bg-sp-bg font-sans text-sp-fg outline-none", __props.popout ? "h-full w-full" : ["fixed inset-y-0 right-0 z-[2147483647] max-w-[96vw] shadow-2xl shadow-black/60 ring-1 ring-sp-border", resizing.value ? "cursor-col-resize select-none" : ""]],
					tabindex: "-1",
					onKeydown,
					style: __props.popout ? void 0 : { width: `${panelWidth.value}px` }
				}), [
					!__props.popout ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["absolute inset-y-0 left-0 z-20 w-1.5 cursor-col-resize touch-none transition-colors", resizing.value ? "bg-sp-accent" : "hover:bg-sp-accent/50"]),
						title: "拖动调整面板宽度(双击切换全宽)",
						onPointerdown: onResizeDown,
						onPointermove: onResizeMove,
						onPointerup: onResizeUp,
						onPointercancel: onResizeUp,
						onDblclick: onResizeDblClick
					}, null, 34)) : createCommentVNode("", true),
					createBaseVNode("header", _hoisted_1$1, [
						createBaseVNode("div", _hoisted_2$1, [
							createBaseVNode("img", {
								src: unref(logo_64_default),
								alt: "",
								class: "h-[18px] w-[18px] shrink-0",
								draggable: "false"
							}, null, 8, _hoisted_3),
							_cache[8] || (_cache[8] = createBaseVNode("span", { class: "text-sm font-semibold text-sp-fg" }, "接口抓包", -1)),
							createBaseVNode("span", _hoisted_4, toDisplayString(filtered.value.length) + " 条", 1)
						]),
						createBaseVNode("div", _hoisted_5, [
							_cache[9] || (_cache[9] = createBaseVNode("svg", {
								class: "h-3.5 w-3.5 shrink-0 text-sp-faint",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [createBaseVNode("circle", {
								cx: "11",
								cy: "11",
								r: "8"
							}), createBaseVNode("path", { d: "m21 21-4.3-4.3" })], -1)),
							withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(store).filter = $event),
								placeholder: unref(store).contentSearch ? "搜索响应体 / 请求体 / URL / 头…" : "过滤 URL / 方法 / 状态码…",
								class: "min-w-0 flex-1 bg-transparent text-xs text-sp-fg outline-none placeholder:text-sp-faint"
							}, null, 8, _hoisted_6), [[vModelText, unref(store).filter]]),
							unref(store).contentSearch && unref(store).filter.trim() ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass(["shrink-0 font-mono text-[10px] tabular-nums", unref(globalState).truncated ? "text-sp-warn" : "text-sp-faint"]),
								title: unref(globalState).truncated ? "正文扫描超出预算,结果可能不完整" : unref(globalState).scanning ? "正在扫描已捕获记录" : `命中 ${unref(globalState).matched} 条记录`
							}, toDisplayString(unref(globalState).scanning ? `${scanPct.value}%` : `${unref(globalState).totalHits} 处`), 11, _hoisted_7)) : createCommentVNode("", true),
							createBaseVNode("button", {
								title: unref(store).contentSearch ? "当前搜索响应体 / 请求体 / 头,点击只过滤 URL" : "当前只过滤 URL,点击搜索响应体 / 请求体 / 头",
								class: normalizeClass(["h-6 shrink-0 cursor-pointer rounded px-1.5 text-[11px] transition-colors select-none", unref(store).contentSearch ? "bg-sp-accent-soft text-sp-accent-fg" : "text-sp-faint hover:bg-sp-hover hover:text-sp-fg"]),
								onClick: _cache[1] || (_cache[1] = ($event) => unref(store).contentSearch = !unref(store).contentSearch)
							}, "全文", 10, _hoisted_8)
						]),
						withDirectives(createBaseVNode("select", {
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(store).methodFilter = $event),
							title: "按请求方法筛选",
							class: normalizeClass(["h-7 shrink-0 cursor-pointer rounded-md bg-sp-input/80 text-xs text-sp-body ring-1 ring-sp-border outline-none focus:ring-sp-accent/60", unref(store).methodFilter ? "text-sp-accent-fg ring-sp-accent/60" : ""])
						}, [_cache[10] || (_cache[10] = createBaseVNode("option", { value: "" }, "全部方法", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(methodOptions.value, (m) => {
							return openBlock(), createElementBlock("option", {
								key: m,
								value: m
							}, toDisplayString(m), 9, _hoisted_9);
						}), 128))], 2), [[vModelSelect, unref(store).methodFilter]]),
						withDirectives(createBaseVNode("select", {
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(store).statusFilter = $event),
							title: "按状态码筛选",
							class: normalizeClass(["h-7 shrink-0 cursor-pointer rounded-md bg-sp-input/80 text-xs text-sp-body ring-1 ring-sp-border outline-none focus:ring-sp-accent/60", unref(store).statusFilter ? "text-sp-accent-fg ring-sp-accent/60" : ""])
						}, [..._cache[11] || (_cache[11] = [createStaticVNode("<option value=\"\">全部状态</option><option value=\"2xx\">2xx 成功</option><option value=\"3xx\">3xx 重定向</option><option value=\"4xx\">4xx 客户端错误</option><option value=\"5xx\">5xx 服务端错误</option><option value=\"err\">失败(无响应)</option>", 6)])], 2), [[vModelSelect, unref(store).statusFilter]]),
						createBaseVNode("button", {
							title: unref(settings).capture ? "捕获已开启,点击暂停记录新请求" : "捕获已暂停,点击恢复记录",
							class: normalizeClass(["flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs ring-1 transition-colors", unref(settings).capture ? "bg-sp-ok/15 text-sp-ok ring-sp-ok/40" : "bg-sp-input/80 text-sp-faint ring-sp-border"]),
							onClick: _cache[4] || (_cache[4] = ($event) => unref(settings).capture = !unref(settings).capture)
						}, [createBaseVNode("span", { class: normalizeClass(["h-1.5 w-1.5 rounded-full", unref(settings).capture ? "bg-sp-ok" : "bg-sp-faint"]) }, null, 2), _cache[12] || (_cache[12] = createTextVNode(" 捕获 ", -1))], 10, _hoisted_10),
						createBaseVNode("button", {
							title: unref(settings).persist ? "持久化已开启:响应体明文写入本源 IndexedDB(页面脚本可读),点击关闭" : "持久化已关闭(推荐);开启后响应体明文写入本源 IndexedDB,供跨会话查看/导出",
							class: normalizeClass(["flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs ring-1 transition-colors", unref(settings).persist ? "bg-sp-warn/15 text-sp-warn ring-sp-warn/40" : "bg-sp-input/80 text-sp-faint ring-sp-border"]),
							onClick: _cache[5] || (_cache[5] = ($event) => unref(settings).persist = !unref(settings).persist)
						}, [createBaseVNode("span", { class: normalizeClass(["h-1.5 w-1.5 rounded-full", unref(settings).persist ? "bg-sp-warn" : "bg-sp-faint"]) }, null, 2), _cache[13] || (_cache[13] = createTextVNode(" 持久化 ", -1))], 10, _hoisted_11),
						createBaseVNode("div", _hoisted_12, [
							createVNode(ThemeMenu_default),
							__props.popout ? (openBlock(), createElementBlock("button", {
								key: 0,
								title: "收回页面内显示",
								class: "flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg",
								onClick: _cache[6] || (_cache[6] = ($event) => emit("dock"))
							}, [..._cache[14] || (_cache[14] = [createBaseVNode("svg", {
								class: "h-4 w-4",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [createBaseVNode("rect", {
								width: "18",
								height: "18",
								x: "3",
								y: "3",
								rx: "2"
							}), createBaseVNode("path", { d: "M15 3v18" })], -1)])])) : (openBlock(), createElementBlock("button", {
								key: 1,
								title: "弹出为独立窗口:可拖到其他屏幕,与页面实时同步",
								class: "flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg",
								onClick: _cache[7] || (_cache[7] = ($event) => emit("popout"))
							}, [..._cache[15] || (_cache[15] = [createBaseVNode("svg", {
								class: "h-4 w-4",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [
								createBaseVNode("path", { d: "M15 3h6v6" }),
								createBaseVNode("path", { d: "M10 14 21 3" }),
								createBaseVNode("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" })
							], -1)])])),
							createBaseVNode("button", {
								title: "导出全部记录(JSON)",
								disabled: !unref(store).records.length,
								class: "flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:opacity-30 disabled:hover:bg-transparent",
								onClick: exportAll
							}, [..._cache[16] || (_cache[16] = [createBaseVNode("svg", {
								class: "h-4 w-4",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [
								createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
								createBaseVNode("polyline", { points: "7 10 12 15 17 10" }),
								createBaseVNode("line", {
									x1: "12",
									x2: "12",
									y1: "15",
									y2: "3"
								})
							], -1)])], 8, _hoisted_13),
							createBaseVNode("button", {
								title: "清空记录",
								disabled: !unref(store).records.length,
								class: "flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:opacity-30 disabled:hover:bg-transparent",
								onClick: clearRecords
							}, [..._cache[17] || (_cache[17] = [createBaseVNode("svg", {
								class: "h-4 w-4",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [
								createBaseVNode("path", { d: "M3 6h18" }),
								createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
								createBaseVNode("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
							], -1)])], 8, _hoisted_14),
							createBaseVNode("button", {
								title: __props.popout ? "关闭窗口(Esc)" : "关闭(Esc)",
								class: "flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg",
								onClick: onClose
							}, [..._cache[18] || (_cache[18] = [createBaseVNode("svg", {
								class: "h-4 w-4",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [createBaseVNode("path", { d: "M18 6 6 18" }), createBaseVNode("path", { d: "m6 6 12 12" })], -1)])], 8, _hoisted_15)
						])
					]),
					unref(settings).persist ? (openBlock(), createElementBlock("div", _hoisted_16, [..._cache[19] || (_cache[19] = [createBaseVNode("svg", {
						class: "h-3.5 w-3.5 shrink-0",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [
						createBaseVNode("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
						createBaseVNode("path", { d: "M12 9v4" }),
						createBaseVNode("path", { d: "M12 17h.01" })
					], -1), createTextVNode(" 持久化已开启:响应体会明文写入本源 IndexedDB,本页面脚本可读取;敏感请求头已掩码落库,仅建议在可信环境使用。 ", -1)])])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_17, [createVNode(RecordList_default, {
						records: filtered.value,
						total: unref(store).records.length,
						hits: unref(globalHits),
						class: "w-[clamp(220px,34%,320px)] shrink-0 border-r border-sp-border",
						onSelect: onSelectRecord
					}, null, 8, [
						"records",
						"total",
						"hits"
					]), createBaseVNode("div", _hoisted_18, [createVNode(RecordDetail_default)])])
				], 16);
			};
		}
	});
	var main_default = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-orange-400:oklch(75% .183 55.934);--color-orange-500:oklch(70.5% .213 47.604);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-emerald-300:oklch(84.5% .143 164.978);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-sky-300:oklch(82.8% .111 230.318);--color-sky-400:oklch(74.6% .16 232.661);--color-sky-500:oklch(68.5% .169 237.323);--color-sky-600:oklch(58.8% .158 241.966);--color-blue-300:oklch(80.9% .105 251.813);--color-blue-400:oklch(70.7% .165 254.624);--color-blue-500:oklch(62.3% .214 259.815);--color-violet-400:oklch(70.2% .183 293.541);--color-violet-500:oklch(60.6% .25 292.717);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-500:oklch(64.5% .246 16.439);--color-zinc-100:oklch(96.7% .001 286.375);--color-zinc-200:oklch(92% .004 286.32);--color-zinc-300:oklch(87.1% .006 286.286);--color-zinc-400:oklch(70.5% .015 286.067);--color-zinc-500:oklch(55.2% .016 285.938);--color-zinc-600:oklch(44.2% .017 285.786);--color-zinc-700:oklch(37% .013 285.805);--color-zinc-800:oklch(27.4% .006 286.033);--color-zinc-900:oklch(21% .006 285.885);--color-zinc-950:oklch(14.1% .005 285.823);--color-black:#000;--color-white:#fff;--spacing:4px;--container-md:448px;--container-3xl:768px;--text-xs:12px;--text-xs--line-height:calc(1 / .75);--text-sm:14px;--text-sm--line-height:calc(1.25 / .875);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-wider:.05em;--radius-md:6px;--radius-lg:8px;--radius-xl:12px;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-sp-bg:var(--sp-bg);--color-sp-elev:var(--sp-elev);--color-sp-input:var(--sp-input);--color-sp-active:var(--sp-active);--color-sp-hover:var(--sp-hover);--color-sp-border:var(--sp-border);--color-sp-line:var(--sp-line);--color-sp-inset:var(--sp-inset);--color-sp-mask:var(--sp-mask);--color-sp-fg:var(--sp-fg);--color-sp-body:var(--sp-body);--color-sp-muted:var(--sp-muted);--color-sp-faint:var(--sp-faint);--color-sp-ghost:var(--sp-ghost);--color-sp-accent:var(--sp-accent);--color-sp-accent-fg:var(--sp-accent-fg);--color-sp-accent-solid:var(--sp-accent-solid);--color-sp-on-accent:var(--sp-on-accent);--color-sp-ok:var(--sp-ok);--color-sp-info:var(--sp-info);--color-sp-warn:var(--sp-warn);--color-sp-err:var(--sp-err);--color-sp-bool:var(--sp-bool)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{inset:0}.inset-y-0{inset-block:0}.top-0{top:0}.top-6{top:calc(var(--spacing) * 6)}.top-full{top:100%}.right-0{right:0}.right-5{right:calc(var(--spacing) * 5)}.bottom-5{bottom:calc(var(--spacing) * 5)}.bottom-8{bottom:calc(var(--spacing) * 8)}.left-0{left:0}.left-1{left:var(--spacing)}.left-1\\/2{left:50%}.z-10{z-index:10}.z-20{z-index:20}.z-\\[2147483647\\]{z-index:2147483647}.container{width:100%}@media (width>=640px){.container{max-width:640px}}@media (width>=768px){.container{max-width:768px}}@media (width>=1024px){.container{max-width:1024px}}@media (width>=1280px){.container{max-width:1280px}}@media (width>=1536px){.container{max-width:1536px}}.mx-auto{margin-inline:auto}.my-0{margin-block:0}.my-0\\.5{margin-block:calc(var(--spacing) * .5)}.mt-0{margin-top:0}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-2\\.5{margin-top:calc(var(--spacing) * 2.5)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mr-1{margin-right:var(--spacing)}.mr-3{margin-right:calc(var(--spacing) * 3)}.mb-1{margin-bottom:var(--spacing)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.ml-1{margin-left:var(--spacing)}.ml-1\\.5{margin-left:calc(var(--spacing) * 1.5)}.ml-2{margin-left:calc(var(--spacing) * 2)}.ml-3{margin-left:calc(var(--spacing) * 3)}.ml-4{margin-left:calc(var(--spacing) * 4)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.table{display:table}.h-1{height:var(--spacing)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-48{height:calc(var(--spacing) * 48)}.h-\\[18px\\]{height:18px}.h-full{height:100%}.max-h-48{max-height:calc(var(--spacing) * 48)}.max-h-72{max-height:calc(var(--spacing) * 72)}.max-h-\\[45\\%\\]{max-height:45%}.max-h-\\[80vh\\]{max-height:80vh}.min-h-0{min-height:0}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-12{min-height:calc(var(--spacing) * 12)}.w-0{width:0}.w-1{width:var(--spacing)}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-10{width:calc(var(--spacing) * 10)}.w-14{width:calc(var(--spacing) * 14)}.w-44{width:calc(var(--spacing) * 44)}.w-48{width:calc(var(--spacing) * 48)}.w-\\[7ch\\]{width:7ch}.w-\\[18px\\]{width:18px}.w-\\[88px\\]{width:88px}.w-\\[clamp\\(120px\\,18\\%\\,176px\\)\\]{width:clamp(120px,18%,176px)}.w-\\[clamp\\(220px\\,34\\%\\,320px\\)\\]{width:clamp(220px,34%,320px)}.w-full{width:100%}.w-max{width:max-content}.max-w-3xl{max-width:var(--container-3xl)}.max-w-40{max-width:calc(var(--spacing) * 40)}.max-w-\\[40\\%\\]{max-width:40%}.max-w-\\[45\\%\\]{max-width:45%}.max-w-\\[96vw\\]{max-width:96vw}.max-w-md{max-width:var(--container-md)}.min-w-0{min-width:0}.min-w-5{min-width:calc(var(--spacing) * 5)}.min-w-16{min-width:calc(var(--spacing) * 16)}.min-w-\\[150px\\]{min-width:150px}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1{--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-90{rotate:90deg}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-col-resize{cursor:col-resize}.cursor-grab{cursor:grab}.cursor-grabbing{cursor:grabbing}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.resize{resize:both}.\\[grid-template-columns\\:repeat\\(auto-fit\\,minmax\\(190px\\,1fr\\)\\)\\]{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-y-1{row-gap:var(--spacing)}.gap-y-1\\.5{row-gap:calc(var(--spacing) * 1.5)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:4px}.rounded-\\[2px\\]{border-radius:2px}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-l-2{border-left-style:var(--tw-border-style);border-left-width:2px}.border-amber-500{border-color:var(--color-amber-500)}.border-blue-500{border-color:var(--color-blue-500)}.border-sp-accent{border-color:var(--sp-accent)}.border-sp-border{border-color:var(--sp-border)}.border-sp-line{border-color:var(--sp-line)}.border-sp-warn,.border-sp-warn\\/20{border-color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.border-sp-warn\\/20{border-color:color-mix(in oklab, var(--sp-warn) 20%, transparent)}}.border-transparent{border-color:#0000}.border-white{border-color:var(--color-white)}.bg-amber-400{background-color:var(--color-amber-400)}.bg-amber-500{background-color:var(--color-amber-500)}.bg-black{background-color:var(--color-black)}.bg-blue-500{background-color:var(--color-blue-500)}.bg-emerald-400{background-color:var(--color-emerald-400)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-orange-500{background-color:var(--color-orange-500)}.bg-rose-500{background-color:var(--color-rose-500)}.bg-sky-500{background-color:var(--color-sky-500)}.bg-sky-600{background-color:var(--color-sky-600)}.bg-sp-accent{background-color:var(--sp-accent)}.bg-sp-accent-soft{background-color:var(--sp-accent-soft)}.bg-sp-accent-solid{background-color:var(--sp-accent-solid)}.bg-sp-accent\\/15{background-color:var(--sp-accent)}@supports (color:color-mix(in lab, red, red)){.bg-sp-accent\\/15{background-color:color-mix(in oklab, var(--sp-accent) 15%, transparent)}}.bg-sp-active{background-color:var(--sp-active)}.bg-sp-bg,.bg-sp-bg\\/90{background-color:var(--sp-bg)}@supports (color:color-mix(in lab, red, red)){.bg-sp-bg\\/90{background-color:color-mix(in oklab, var(--sp-bg) 90%, transparent)}}.bg-sp-bool,.bg-sp-bool\\/15{background-color:var(--sp-bool)}@supports (color:color-mix(in lab, red, red)){.bg-sp-bool\\/15{background-color:color-mix(in oklab, var(--sp-bool) 15%, transparent)}}.bg-sp-elev,.bg-sp-elev\\/60{background-color:var(--sp-elev)}@supports (color:color-mix(in lab, red, red)){.bg-sp-elev\\/60{background-color:color-mix(in oklab, var(--sp-elev) 60%, transparent)}}.bg-sp-err,.bg-sp-err\\/15{background-color:var(--sp-err)}@supports (color:color-mix(in lab, red, red)){.bg-sp-err\\/15{background-color:color-mix(in oklab, var(--sp-err) 15%, transparent)}}.bg-sp-faint{background-color:var(--sp-faint)}.bg-sp-ghost,.bg-sp-ghost\\/15{background-color:var(--sp-ghost)}@supports (color:color-mix(in lab, red, red)){.bg-sp-ghost\\/15{background-color:color-mix(in oklab, var(--sp-ghost) 15%, transparent)}}.bg-sp-hover{background-color:var(--sp-hover)}.bg-sp-info,.bg-sp-info\\/10{background-color:var(--sp-info)}@supports (color:color-mix(in lab, red, red)){.bg-sp-info\\/10{background-color:color-mix(in oklab, var(--sp-info) 10%, transparent)}}.bg-sp-info\\/15{background-color:var(--sp-info)}@supports (color:color-mix(in lab, red, red)){.bg-sp-info\\/15{background-color:color-mix(in oklab, var(--sp-info) 15%, transparent)}}.bg-sp-input,.bg-sp-input\\/60{background-color:var(--sp-input)}@supports (color:color-mix(in lab, red, red)){.bg-sp-input\\/60{background-color:color-mix(in oklab, var(--sp-input) 60%, transparent)}}.bg-sp-input\\/80{background-color:var(--sp-input)}@supports (color:color-mix(in lab, red, red)){.bg-sp-input\\/80{background-color:color-mix(in oklab, var(--sp-input) 80%, transparent)}}.bg-sp-inset{background-color:var(--sp-inset)}.bg-sp-mask{background-color:var(--sp-mask)}.bg-sp-ok,.bg-sp-ok\\/15{background-color:var(--sp-ok)}@supports (color:color-mix(in lab, red, red)){.bg-sp-ok\\/15{background-color:color-mix(in oklab, var(--sp-ok) 15%, transparent)}}.bg-sp-warn,.bg-sp-warn\\/10{background-color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.bg-sp-warn\\/10{background-color:color-mix(in oklab, var(--sp-warn) 10%, transparent)}}.bg-sp-warn\\/15{background-color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.bg-sp-warn\\/15{background-color:color-mix(in oklab, var(--sp-warn) 15%, transparent)}}.bg-sp-warn\\/20{background-color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.bg-sp-warn\\/20{background-color:color-mix(in oklab, var(--sp-warn) 20%, transparent)}}.bg-sp-warn\\/35{background-color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.bg-sp-warn\\/35{background-color:color-mix(in oklab, var(--sp-warn) 35%, transparent)}}.bg-transparent{background-color:#0000}.bg-violet-500{background-color:var(--color-violet-500)}.bg-zinc-500{background-color:var(--color-zinc-500)}.bg-zinc-600{background-color:var(--color-zinc-600)}.bg-zinc-800{background-color:var(--color-zinc-800)}.bg-zinc-900{background-color:var(--color-zinc-900)}.bg-zinc-950{background-color:var(--color-zinc-950)}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-8{padding:calc(var(--spacing) * 8)}.px-1{padding-inline:var(--spacing)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0{padding-block:0}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-8{padding-block:calc(var(--spacing) * 8)}.pr-2{padding-right:calc(var(--spacing) * 2)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-4{padding-right:calc(var(--spacing) * 4)}.pb-0{padding-bottom:0}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pl-2{padding-left:calc(var(--spacing) * 2)}.pl-2\\.5{padding-left:calc(var(--spacing) * 2.5)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-4{--tw-leading:calc(var(--spacing) * 4);line-height:calc(var(--spacing) * 4)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-all{word-break:break-all}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-blue-300{color:var(--color-blue-300)}.text-blue-400{color:var(--color-blue-400)}.text-emerald-300{color:var(--color-emerald-300)}.text-emerald-400{color:var(--color-emerald-400)}.text-orange-400{color:var(--color-orange-400)}.text-rose-400{color:var(--color-rose-400)}.text-sky-300{color:var(--color-sky-300)}.text-sky-400{color:var(--color-sky-400)}.text-sp-accent-fg{color:var(--sp-accent-fg)}.text-sp-body{color:var(--sp-body)}.text-sp-bool{color:var(--sp-bool)}.text-sp-err{color:var(--sp-err)}.text-sp-faint{color:var(--sp-faint)}.text-sp-fg{color:var(--sp-fg)}.text-sp-ghost{color:var(--sp-ghost)}.text-sp-info{color:var(--sp-info)}.text-sp-muted{color:var(--sp-muted)}.text-sp-ok{color:var(--sp-ok)}.text-sp-on-accent{color:var(--sp-on-accent)}.text-sp-warn,.text-sp-warn\\/80{color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.text-sp-warn\\/80{color:color-mix(in oklab, var(--sp-warn) 80%, transparent)}}.text-violet-400{color:var(--color-violet-400)}.text-white{color:var(--color-white)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-600{color:var(--color-zinc-600)}.text-zinc-700{color:var(--color-zinc-700)}.text-zinc-800{color:var(--color-zinc-800)}.capitalize{text-transform:capitalize}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.opacity-0{opacity:0}.opacity-70{opacity:.7}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-black{--tw-shadow-color:#000}@supports (color:color-mix(in lab, red, red)){.shadow-black{--tw-shadow-color:color-mix(in oklab, var(--color-black) var(--tw-shadow-alpha), transparent)}}.shadow-black\\/40{--tw-shadow-color:#0006}@supports (color:color-mix(in lab, red, red)){.shadow-black\\/40{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-black) 40%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-black\\/60{--tw-shadow-color:#0009}@supports (color:color-mix(in lab, red, red)){.shadow-black\\/60{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-black) 60%, transparent) var(--tw-shadow-alpha), transparent)}}.ring-amber-500{--tw-ring-color:var(--color-amber-500)}.ring-blue-500{--tw-ring-color:var(--color-blue-500)}.ring-emerald-500{--tw-ring-color:var(--color-emerald-500)}.ring-sky-500{--tw-ring-color:var(--color-sky-500)}.ring-sp-accent,.ring-sp-accent\\/40{--tw-ring-color:var(--sp-accent)}@supports (color:color-mix(in lab, red, red)){.ring-sp-accent\\/40{--tw-ring-color:color-mix(in oklab, var(--sp-accent) 40%, transparent)}}.ring-sp-accent\\/60{--tw-ring-color:var(--sp-accent)}@supports (color:color-mix(in lab, red, red)){.ring-sp-accent\\/60{--tw-ring-color:color-mix(in oklab, var(--sp-accent) 60%, transparent)}}.ring-sp-border{--tw-ring-color:var(--sp-border)}.ring-sp-fg{--tw-ring-color:var(--sp-fg)}.ring-sp-info,.ring-sp-info\\/30{--tw-ring-color:var(--sp-info)}@supports (color:color-mix(in lab, red, red)){.ring-sp-info\\/30{--tw-ring-color:color-mix(in oklab, var(--sp-info) 30%, transparent)}}.ring-sp-ok,.ring-sp-ok\\/40{--tw-ring-color:var(--sp-ok)}@supports (color:color-mix(in lab, red, red)){.ring-sp-ok\\/40{--tw-ring-color:color-mix(in oklab, var(--sp-ok) 40%, transparent)}}.ring-sp-warn,.ring-sp-warn\\/40{--tw-ring-color:var(--sp-warn)}@supports (color:color-mix(in lab, red, red)){.ring-sp-warn\\/40{--tw-ring-color:color-mix(in oklab, var(--sp-warn) 40%, transparent)}}.ring-transparent{--tw-ring-color:transparent}.ring-white{--tw-ring-color:var(--color-white)}.ring-offset-2{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)}.ring-offset-sp-elev{--tw-ring-offset-color:var(--sp-elev)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-none{transition-property:none}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}.placeholder\\:text-sp-faint::placeholder{color:var(--sp-faint)}.last\\:border-b-0:last-child{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.focus-within\\:ring-sp-accent\\/60:focus-within{--tw-ring-color:var(--sp-accent)}@supports (color:color-mix(in lab, red, red)){.focus-within\\:ring-sp-accent\\/60:focus-within{--tw-ring-color:color-mix(in oklab, var(--sp-accent) 60%, transparent)}}@media (hover:hover){.hover\\:scale-105:hover{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:scale-110:hover{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:bg-sp-accent\\/50:hover{background-color:var(--sp-accent)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-sp-accent\\/50:hover{background-color:color-mix(in oklab, var(--sp-accent) 50%, transparent)}}.hover\\:bg-sp-elev\\/90:hover{background-color:var(--sp-elev)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-sp-elev\\/90:hover{background-color:color-mix(in oklab, var(--sp-elev) 90%, transparent)}}.hover\\:bg-sp-hover:hover{background-color:var(--sp-hover)}.hover\\:text-sp-accent-fg:hover{color:var(--sp-accent-fg)}.hover\\:text-sp-fg:hover{color:var(--sp-fg)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus\\:ring-sp-accent\\/60:focus{--tw-ring-color:var(--sp-accent)}@supports (color:color-mix(in lab, red, red)){.focus\\:ring-sp-accent\\/60:focus{--tw-ring-color:color-mix(in oklab, var(--sp-accent) 60%, transparent)}}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}@media (hover:hover){.enabled\\:hover\\:bg-sp-hover:enabled:hover{background-color:var(--sp-hover)}.enabled\\:hover\\:text-sp-fg:enabled:hover{color:var(--sp-fg)}}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-30:disabled{opacity:.3}.disabled\\:opacity-40:disabled{opacity:.4}@media (hover:hover){.disabled\\:hover\\:bg-transparent:disabled:hover{background-color:#0000}}@media (width>=640px){.sm\\:inline{display:inline}}}:host{--sp-bg:#09090b;--sp-elev:#18181b;--sp-input:#27272a;--sp-active:#52525b;--sp-hover:#ffffff0d;--sp-border:#ffffff1a;--sp-line:#ffffff0d;--sp-inset:#0000004d;--sp-mask:#000000b3;--sp-fg:#e4e4e7;--sp-body:#d4d4d8;--sp-muted:#a1a1aa;--sp-faint:#71717a;--sp-ghost:#52525b;--sp-scrollbar:#3f3f46;--sp-scrollbar-hover:#52525b;--sp-ok:#34d399;--sp-info:#7dd3fc;--sp-warn:#fbbf24;--sp-err:#fb7185;--sp-bool:#c084fc;--sp-on-accent:#fff;--sp-accent:#3b82f6;--sp-accent-fg:#93c5fd;--sp-accent-solid:#2563eb;--sp-accent-soft:#3b82f64d;--sp-soft-faint:#b9b9c0;--sp-soft-ghost:#9c9ca4;--tw-border-style:solid}.sp-root{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;font-size:16px}[data-sp-mode=light]{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--sp-bg:#fff;--sp-elev:#f4f4f5;--sp-input:#e4e4e7;--sp-active:#d4d4d8;--sp-hover:#0000000d;--sp-border:#0000001a;--sp-line:#0000000f;--sp-inset:#0000000d;--sp-mask:#00000073;--sp-fg:#18181b;--sp-body:#3f3f46;--sp-muted:#52525b;--sp-faint:#71717a;--sp-ghost:#a1a1aa;--sp-scrollbar:#c4c4c8;--sp-scrollbar-hover:#a1a1aa;--sp-ok:#059669;--sp-info:#0369a1;--sp-warn:#b45309;--sp-err:#e11d48;--sp-bool:#7e22ce;--sp-accent-soft:#2563eb1f;--sp-soft-faint:#565660;--sp-soft-ghost:#6a6972}[data-sp-accent=blue]{--sp-accent:#3b82f6;--sp-accent-fg:#93c5fd;--sp-accent-solid:#2563eb;--sp-accent-soft:#3b82f64d}[data-sp-accent=violet]{--sp-accent:#8b5cf6;--sp-accent-fg:#c4b5fd;--sp-accent-solid:#7c3aed;--sp-accent-soft:#8b5cf652}[data-sp-accent=teal]{--sp-accent:#14b8a6;--sp-accent-fg:#5eead4;--sp-accent-solid:#0d9488;--sp-accent-soft:#14b8a647}[data-sp-accent=orange]{--sp-accent:#f97316;--sp-accent-fg:#fdba74;--sp-accent-solid:#ea580c;--sp-accent-soft:#f9731647}[data-sp-mode=light][data-sp-accent=blue]{--sp-accent:#2563eb;--sp-accent-fg:#1d4ed8;--sp-accent-solid:#2563eb;--sp-accent-soft:#2563eb1f}[data-sp-mode=light][data-sp-accent=violet]{--sp-accent:#7c3aed;--sp-accent-fg:#6d28d9;--sp-accent-solid:#6d28d9;--sp-accent-soft:#7c3aed1f}[data-sp-mode=light][data-sp-accent=teal]{--sp-accent:#0d9488;--sp-accent-fg:#0f766e;--sp-accent-solid:#0f766e;--sp-accent-soft:#0d94881f}[data-sp-mode=light][data-sp-accent=orange]{--sp-accent:#ea580c;--sp-accent-fg:#c2410c;--sp-accent-solid:#c2410c;--sp-accent-soft:#ea580c1f}.sp-on-soft{--sp-faint:var(--sp-soft-faint);--sp-ghost:var(--sp-soft-ghost)}.sp-scroll{scrollbar-width:thin;scrollbar-color:var(--sp-scrollbar) transparent;overscroll-behavior:contain}.sp-scroll::-webkit-scrollbar{width:8px;height:8px}.sp-scroll::-webkit-scrollbar-thumb{background:var(--sp-scrollbar);border-radius:9999px}.sp-scroll::-webkit-scrollbar-thumb:hover{background:var(--sp-scrollbar-hover)}.sp-scroll::-webkit-scrollbar-track{background:0 0}.sp-drawer-enter-active,.sp-drawer-leave-active{transition:transform .25s cubic-bezier(.4,0,.2,1),opacity .25s}.sp-drawer-enter-from,.sp-drawer-leave-to{transform:translate(100%)}@keyframes sp-pop{0%{transform:scale(.6)}60%{transform:scale(1.15)}to{transform:scale(1)}}.sp-pop{animation:.3s ease-out sp-pop}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}";
	var popout = reactive({ open: false });
	var WINDOW_NAME = "sniffer-panel-popout";
	var WINDOW_FEATURES = "popup,width=960,height=720";
	var HOST_ID = "sniffer-panel-popout-host";
	function docBg(mode) {
		return mode === "light" ? "#ffffff" : "#09090b";
	}
	watch(resolvedMode, (mode) => {
		if (popWin && !popWin.closed) popWin.document.documentElement.style.background = docBg(mode);
	});
	var popWin = null;
	var popApp = null;
	function teardown() {
		popApp?.unmount();
		popApp = null;
		popWin = null;
		popout.open = false;
		setActiveView(null);
	}
	function closePopout() {
		const win = popWin;
		teardown();
		win?.close();
	}
	function dockPopout() {
		closePopout();
		store.open = true;
	}
	function openPopout() {
		if (popWin && !popWin.closed) {
			popWin.focus();
			return true;
		}
		teardown();
		const win = window.open("about:blank", WINDOW_NAME, WINDOW_FEATURES);
		if (!win) {
			logger.warn("ui", "popout-blocked");
			return false;
		}
		let doc;
		try {
			doc = win.document;
			doc.title = "接口抓包面板";
			doc.documentElement.style.cssText = `height:100%;background:${docBg(resolvedMode.value)};`;
			doc.body.style.cssText = "margin:0;height:100%;overflow:hidden;";
			const icon = doc.createElement("link");
			icon.rel = "icon";
			icon.href = logo_64_default;
			doc.head.appendChild(icon);
			const app = attachShadowPanel(doc, main_default, HOST_ID, "position:fixed;inset:0;");
			app.style.cssText = "width:100%;height:100%;";
			app.addEventListener("keydown", (e) => {
				if (e.key === "Escape") closePopout();
			});
			popApp = createApp({ render: () => h(Panel_default, {
				popout: true,
				onDock: dockPopout,
				onClose: closePopout
			}) });
			popApp.mount(app);
		} catch (e) {
			logger.error("ui", "popout-render-failed", void 0, e);
			win.close();
			return false;
		}
		popWin = win;
		popout.open = true;
		setActiveView(win);
		win.addEventListener("unload", () => {
			logger.debug("ui", "popout-unload");
			teardown();
		});
		logger.debug("ui", "popout-open");
		return true;
	}
	window.addEventListener("pagehide", () => {
		if (popout.open) {
			logger.debug("ui", "popout-pagehide");
			closePopout();
		}
	});
	var KEY = "sniffer-panel:fab-pos";
	var EDGE = 8;
	var DRAG_THRESHOLD = 4;
	function loadPos() {
		try {
			const raw = localStorage.getItem(KEY);
			if (!raw) return null;
			const p = JSON.parse(raw);
			return typeof p.x === "number" && typeof p.y === "number" ? {
				x: p.x,
				y: p.y
			} : null;
		} catch {
			return null;
		}
	}
	function savePos(p) {
		try {
			if (p) localStorage.setItem(KEY, JSON.stringify(p));
			else localStorage.removeItem(KEY);
		} catch {}
	}
	function clampToViewport(p, w, h) {
		const vw = window.innerWidth;
		const vh = window.innerHeight;
		const halfW = w / 2;
		const halfH = h / 2;
		const clamp = (v, half, size) => {
			const lo = Math.min(EDGE + half, size / 2);
			const hi = Math.max(size - EDGE - half, size / 2);
			return Math.min(Math.max(v, lo), hi);
		};
		return {
			x: clamp(p.x, halfW, vw),
			y: clamp(p.y, halfH, vh)
		};
	}
	function useFabDrag(onTap) {
		const btn = useTemplateRef("btn");
		const pos = ref(loadPos());
		const dragging = ref(false);
		let el = null;
		let start = {
			x: 0,
			y: 0
		};
		let origin = {
			x: 0,
			y: 0
		};
		let size = {
			w: 0,
			h: 0
		};
		let moved = false;
		function measure() {
			return btn.value ? btn.value.getBoundingClientRect() : null;
		}
		function keepInViewport() {
			if (!pos.value) return;
			const r = measure();
			if (!r) return;
			pos.value = clampToViewport(pos.value, r.width, r.height);
		}
		function onPointerDown(e) {
			if (!e.isPrimary || e.button !== 0) return;
			el = e.currentTarget;
			const r = el.getBoundingClientRect();
			size = {
				w: r.width,
				h: r.height
			};
			origin = {
				x: r.left + r.width / 2,
				y: r.top + r.height / 2
			};
			start = {
				x: e.clientX,
				y: e.clientY
			};
			moved = false;
			el.setPointerCapture(e.pointerId);
		}
		function onPointerMove(e) {
			if (!el) return;
			const dx = e.clientX - start.x;
			const dy = e.clientY - start.y;
			if (!moved) {
				if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
				moved = true;
				dragging.value = true;
			}
			pos.value = clampToViewport({
				x: origin.x + dx,
				y: origin.y + dy
			}, size.w, size.h);
		}
		function onPointerUp() {
			if (!el) return;
			if (moved) {
				savePos(pos.value);
				logger.debug("ui", "fab-dragged", pos.value ?? void 0);
			}
			el = null;
			dragging.value = false;
		}
		function onPointerCancel() {
			el = null;
			dragging.value = false;
		}
		function onClick(e) {
			if (moved) {
				e.preventDefault();
				e.stopPropagation();
				return;
			}
			onTap();
		}
		function resetPos() {
			pos.value = null;
			savePos(null);
		}
		onMounted(() => {
			keepInViewport();
			window.addEventListener("resize", keepInViewport);
		});
		onBeforeUnmount(() => window.removeEventListener("resize", keepInViewport));
		return {
			pos,
			dragging,
			onPointerDown,
			onPointerMove,
			onPointerUp,
			onPointerCancel,
			onClick,
			resetPos
		};
	}
	var _hoisted_1 = ["title"];
	var _hoisted_2 = ["src"];
	var App_default = defineComponent({
		__name: "App",
		setup(__props) {
			const notice = ref("");
			let noticeTimer;
			function toast(message, ms = 4e3) {
				notice.value = message;
				clearTimeout(noticeTimer);
				noticeTimer = setTimeout(() => notice.value = "", ms);
			}
			function onFabTap() {
				if (popout.open) {
					openPopout();
					return;
				}
				store.open = true;
				store.unread = 0;
			}
			function requestPopout() {
				if (openPopout()) {
					store.open = false;
					store.unread = 0;
				} else toast("独立窗口被浏览器拦截:请在本站点允许\"弹出式窗口\"后重试");
			}
			const { pos, dragging, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClick: onFabClick, resetPos } = useFabDrag(onFabTap);
			const fabTitle = computed(() => {
				if (popout.open) return "面板已弹出为独立窗口,点击聚焦";
				return `${settings.capture ? "点击打开抓包面板" : "捕获已暂停,点击打开面板"}(可拖动,右键复位)`;
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					createBaseVNode("button", mergeProps({
						ref: "btn",
						type: "button",
						class: ["fixed z-[2147483647] flex w-max select-none items-center gap-2 rounded-full bg-sp-bg/90 py-2.5 pr-4 pl-4 text-sm text-sp-fg shadow-lg shadow-black/40 ring-1 ring-sp-border backdrop-blur touch-none whitespace-nowrap", [
							unref(pos) ? "-translate-x-1/2 -translate-y-1/2" : "right-5 bottom-5",
							unref(dragging) ? "cursor-grabbing transition-none" : "cursor-grab transition-all hover:scale-105 hover:bg-sp-elev/90 active:scale-95",
							unref(settings).capture ? "" : "opacity-70"
						]]
					}, unref(themeAttrs), {
						style: unref(pos) ? {
							left: `${unref(pos).x}px`,
							top: `${unref(pos).y}px`
						} : void 0,
						title: fabTitle.value,
						onPointerdown: _cache[0] || (_cache[0] = (...args) => unref(onPointerDown) && unref(onPointerDown)(...args)),
						onPointermove: _cache[1] || (_cache[1] = (...args) => unref(onPointerMove) && unref(onPointerMove)(...args)),
						onPointerup: _cache[2] || (_cache[2] = (...args) => unref(onPointerUp) && unref(onPointerUp)(...args)),
						onPointercancel: _cache[3] || (_cache[3] = (...args) => unref(onPointerCancel) && unref(onPointerCancel)(...args)),
						onClick: _cache[4] || (_cache[4] = (...args) => unref(onFabClick) && unref(onFabClick)(...args)),
						onContextmenu: _cache[5] || (_cache[5] = withModifiers((...args) => unref(resetPos) && unref(resetPos)(...args), ["prevent"]))
					}), [
						createBaseVNode("img", {
							src: unref(logo_64_default),
							alt: "",
							class: "h-5 w-5 shrink-0",
							draggable: "false"
						}, null, 8, _hoisted_2),
						_cache[6] || (_cache[6] = createBaseVNode("span", { class: "text-sm font-medium" }, "抓包", -1)),
						unref(store).unread ? (openBlock(), createElementBlock("span", {
							key: unref(store).unread,
							class: "sp-pop flex h-5 min-w-5 items-center justify-center rounded-full bg-sp-accent px-1.5 text-[11px] font-bold text-sp-on-accent"
						}, toDisplayString(unref(store).unread > 99 ? "99+" : unref(store).unread), 1)) : createCommentVNode("", true)
					], 16, _hoisted_1),
					notice.value ? (openBlock(), createElementBlock("div", mergeProps({ key: 0 }, unref(themeAttrs), { class: "pointer-events-none fixed top-6 left-1/2 z-[2147483647] -translate-x-1/2 rounded-lg bg-sp-input px-3 py-1.5 text-xs text-sp-fg shadow-lg shadow-black/40 ring-1 ring-sp-border" }), toDisplayString(notice.value), 17)) : createCommentVNode("", true),
					createVNode(Transition, { name: "sp-drawer" }, {
						default: withCtx(() => [unref(store).open && !unref(popout).open ? (openBlock(), createBlock(Panel_default, {
							key: 0,
							onPopout: requestPopout
						})) : createCommentVNode("", true)]),
						_: 1
					})
				], 64);
			};
		}
	});
	var MUTED_EVENTS = [
		"keydown",
		"keyup",
		"input",
		"change",
		"compositionstart",
		"compositionupdate",
		"compositionend",
		"copy",
		"cut",
		"paste",
		"contextmenu",
		"mousedown",
		"mouseup",
		"mousemove",
		"mouseover",
		"wheel",
		"click",
		"dblclick",
		"touchstart",
		"touchend",
		"pointerdown",
		"pointermove",
		"pointerup",
		"pointercancel",
		"focusin",
		"focusout"
	];
	var HOST_BASE_STYLE = "all:initial!important;position:fixed!important;z-index:2147483647!important;font-size:16px!important;line-height:normal!important;text-size-adjust:100%!important;-webkit-text-size-adjust:100%!important;";
	function forceImportant(style) {
		return style.split(";").map((decl) => decl.trim()).filter(Boolean).map((decl) => `${decl}!important`).join(";");
	}
	function attachShadowPanel(doc, css, hostId, hostStyle) {
		const host = doc.createElement("div");
		host.id = hostId;
		host.style.cssText = HOST_BASE_STYLE + forceImportant(hostStyle);
		(doc.documentElement || doc.body).appendChild(host);
		const root = host.attachShadow({ mode: "open" });
		const style = doc.createElement("style");
		style.textContent = css;
		const app = doc.createElement("div");
		root.appendChild(style);
		root.appendChild(app);
		for (const type of MUTED_EVENTS) host.addEventListener(type, (e) => e.stopPropagation());
		return app;
	}
	function mountPanel(css) {
		logger.debug("ui", "mount-start");
		if (document.getElementById("sniffer-panel-host")) {
			logger.warn("ui", "already-mounted", { href: location.href });
			return;
		}
		const app = attachShadowPanel(document, css, "sniffer-panel-host", "position:fixed;top:0;left:0;width:0;height:0;");
		logger.debug("ui", "host-appended");
		app.addEventListener("keydown", (e) => {
			if (e.key === "Escape") store.open = false;
		});
		createApp(App_default).mount(app);
		logger.debug("ui", "vue-mounted");
	}
	initDebug();
	logger.info("boot", "start", {
		href: location.href,
		form: "production",
		readyState: document.readyState
	});
	try {
		startCapture();
		logger.info("boot", "capture-hooked");
	} catch (e) {
		logger.error("boot", "capture-failed", void 0, e);
	}
	if (settings.persist) db.purge(Date.now());
	try {
		mountPanel(main_default);
		logger.info("boot", "panel-mounted");
	} catch (e) {
		logger.error("boot", "panel-mount-failed", void 0, e);
	}
})();
