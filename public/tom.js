// transposição de cifras: só mexe em linhas que são só de acordes e mantém cada acorde na sua coluna
(function (g) {
  const NOTAS = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
  const IDX = {C:0,"B#":0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,Fb:4,F:5,"E#":5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11,Cb:11};
  const ACORDE = /^\(?[A-G][#b]?(?:maj|min|dim|aug|sus|add|m|M|[0-9]|\+|-|°|º|ø|#|b|\((?:[0-9#b+\-\/M,]|maj|add)*\)|\/[0-9]+[+\-]?)*(?:\/[A-G][#b]?)?\)?$/;
  const NEUTRO = /^(\||\|\||:|\/|\/\/|-|–|\.+|%|\(|\)|\(?\d+\s*[xX]\)?|\(?[xX]\s*\d+\)?)$/;
  const ROTULO = /^\s*\(?(intro(dução)?|solo|final|refrão|ponte|passagem|interlúdio|riff)\s*\d*\s*:\s*/i;
  const ehLinha = l => {
    const t = l.replace(ROTULO, "").trim().split(/\s+/).filter(Boolean);
    return t.some(x => ACORDE.test(x)) && t.every(x => ACORDE.test(x) || NEUTRO.test(x));
  };
  const acorde = (a, n) => a.replace(/(^\(?|\/)([A-G][#b]?)/g, (m, p, nota) => p + NOTAS[(IDX[nota] + n + 120) % 12]);
  const linha = (l, n) => {
    const ini = (l.match(ROTULO) || [""])[0];
    let out = ini;
    l.slice(ini.length).replace(/\S+/g, (tok, pos) => {
      const col = ini.length + pos;
      if (out.length < col) out += " ".repeat(col - out.length);
      else if (out.length && !/\s$/.test(out)) out += " ";
      out += ACORDE.test(tok) ? acorde(tok, n) : tok;
      return tok;
    });
    return out;
  };
  g.Tom = { ehLinha, transpor: (texto, n) => n % 12 ? texto.split("\n").map(l => ehLinha(l) ? linha(l.replace(/\r$/, ""), n) : l).join("\n") : texto };
})(typeof window != "undefined" ? window : globalThis);
