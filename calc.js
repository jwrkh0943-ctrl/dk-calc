/* dk-calc engine — dansk personskat 2025 vs 2026. All values in DKK. */
(function (g) {
  'use strict';

  var R26 = {
    year: 2026, am: 0.08, bund: 0.1201, mellem: 0.075, top: 0.075, toptop: 0.05,
    personfradrag: 54100, besk: 0.1275, beskMax: 63300,
    job: 0.045, jobFrom: 235200, jobMax: 3100,
    mellemFrom: 641200, topFrom: 777900, toptopFrom: 2592700,
    loft: 0.4457
  };
  var R25 = {
    year: 2025, am: 0.08, bund: 0.1201, mellem: 0, top: 0.15, toptop: 0,
    personfradrag: 51600, besk: 0.1230, beskMax: 55600,
    job: 0.045, jobFrom: 224500, jobMax: 2900,
    mellemFrom: 0, topFrom: 611800, toptopFrom: 0,
    loft: 0.5207
  };

  var MUNI = [
    ["Aabenraa",25.60,0.95],["Aalborg",25.60,0.98],["Aarhus",24.52,0.74],["Albertslund",25.60,0.80],
    ["Allerød",25.30,0.58],["Assens",26.10,0.98],["Ballerup",25.50,0.75],["Billund",24.00,0.89],
    ["Bornholm",26.20,0.93],["Brøndby",24.30,0.80],["Brønderslev",26.30,1.06],["Dragør",24.80,0.61],
    ["Egedal",25.70,0.76],["Esbjerg",26.10,0.81],["Faaborg-Midtfyn",26.10,1.05],["Fanø",26.10,1.14],
    ["Favrskov",25.70,0.96],["Faxe",25.80,1.08],["Fredensborg",25.30,0.64],["Fredericia",25.50,0.88],
    ["Frederiksberg",24.50,0.50],["Frederikshavn",26.20,1.03],["Frederikssund",25.60,0.96],["Furesø",24.88,0.70],
    ["Gentofte",24.14,0.38],["Gladsaxe",23.60,0.75],["Glostrup",24.60,0.80],["Greve",24.59,0.81],
    ["Gribskov",25.40,0.85],["Guldborgsund",25.80,1.16],["Haderslev",26.30,0.95],["Halsnæs",25.70,0.85],
    ["Hedensted",25.52,0.98],["Helsingør",25.82,0.63],["Herlev",23.70,0.80],["Herning",25.40,0.99],
    ["Hillerød",25.60,0.69],["Hjørring",26.21,1.19],["Holbæk",25.30,0.96],["Holstebro",25.50,1.08],
    ["Horsens",25.69,0.79],["Hvidovre",25.40,0.72],["Høje-Taastrup",24.60,0.80],["Hørsholm",23.70,0.62],
    ["Ikast-Brande",25.10,0.97],["Ishøj",25.00,0.90],["Jammerbugt",25.70,1.20],["Kalundborg",24.20,1.01],
    ["Kerteminde",26.10,0.98],["Kolding",25.50,0.92],["København",23.39,0.80],["Køge",25.26,0.87],
    ["Langeland",26.30,1.14],["Lejre",25.31,1.05],["Lemvig",25.70,1.27],["Lolland",26.30,1.23],
    ["Lyngby-Taarbæk",24.38,0.60],["Læsø",26.30,1.30],["Mariagerfjord",25.90,1.15],["Middelfart",25.80,0.90],
    ["Morsø",25.80,1.20],["Norddjurs",26.00,1.00],["Nordfyns",26.00,1.04],["Nyborg",26.30,1.00],
    ["Næstved",25.00,0.98],["Odder",25.10,0.95],["Odense",25.50,0.68],["Odsherred",26.30,0.98],
    ["Randers",26.00,0.89],["Rebild",25.83,1.20],["Ringkøbing-Skjern",25.00,1.05],["Ringsted",26.10,0.95],
    ["Roskilde",25.20,0.84],["Rudersdal",23.47,0.57],["Rødovre",25.70,0.72],["Samsø",25.90,1.20],
    ["Silkeborg",25.50,0.94],["Skanderborg",26.00,0.86],["Skive",25.50,1.09],["Slagelse",26.10,0.96],
    ["Solrød",24.99,0.84],["Sorø",26.30,0.95],["Stevns",26.00,1.10],["Struer",25.30,1.20],
    ["Svendborg",26.30,1.02],["Syddjurs",25.90,0.98],["Sønderborg",25.70,0.91],["Thisted",25.50,1.27],
    ["Tårnby",24.10,0.61],["Tønder",25.30,1.16],["Vallensbæk",25.60,0.80],["Varde",25.10,0.95],
    ["Vejen",25.80,1.06],["Vejle",23.40,0.89],["Vesthimmerland",26.30,1.18],["Viborg",25.50,0.93],
    ["Vordingborg",26.30,1.02],["Ærø",26.10,1.07]
  ];

  function muni(name) {
    for (var i = 0; i < MUNI.length; i++) { if (MUNI[i][0] === name) { return MUNI[i]; } }
    return MUNI[50]; // København
  }

  function compute(gross, rate, kirkeskat, church, pension, R) {
    gross = Math.max(0, +gross || 0);
    pension = Math.max(0, +pension || 0);
    var am = gross * R.am;
    var personal = Math.max(0, gross - am - pension);
    var besk = Math.min(gross * R.besk, R.beskMax);
    var job = Math.min(Math.max(0, gross - R.jobFrom) * R.job, R.jobMax);
    var munBase = Math.max(0, personal - R.personfradrag - besk - job);
    var kommune = munBase * rate;
    var kirke = church ? munBase * kirkeskat : 0;
    var bund = Math.max(0, personal - R.personfradrag) * R.bund;

    var mellem = 0, top = 0, toptop = 0, loftNedslag = 0;
    if (R.mellem > 0) {
      var mBase = Math.max(0, personal - R.mellemFrom);
      var total = rate + R.bund + R.mellem;
      if (total > R.loft) { loftNedslag = total - R.loft; }
      var mRate = Math.max(0, R.mellem - loftNedslag);
      mellem = mBase * mRate;
    }
    if (R.top > 0) {
      top = Math.max(0, personal - R.topFrom) * R.top;
      if (R.mellem === 0) {
        // 2025: the 15 % topskat is part of the 52,07 % ceiling
        var total25 = rate + R.bund + R.top;
        if (total25 > R.loft) { top -= Math.max(0, personal - R.topFrom) * (total25 - R.loft); }
      }
    }
    if (R.toptop > 0) {
      toptop = Math.max(0, personal - R.toptopFrom) * R.toptop;
    }

    var tax = am + kommune + kirke + bund + mellem + Math.max(0, top) + toptop;
    return {
      year: R.year, gross: gross, pension: pension, am: am, personal: personal,
      besk: besk, job: job, personfradrag: R.personfradrag, munBase: munBase,
      kommune: kommune, kirke: kirke, bund: bund, mellem: mellem, top: Math.max(0, top), toptop: toptop,
      loftNedslag: loftNedslag, tax: tax, net: gross - tax,
      monthly: (gross - tax) / 12, eff: gross > 0 ? tax / gross : 0
    };
  }

  function calc(o) {
    o = o || {};
    var m = muni(o.kommune);
    var rate = m[1] / 100, kirke = m[2] / 100;
    var gross = Math.max(0, +o.gross || 0);
    var pension = Math.max(0, +o.pension || 0);
    var church = !!o.church;
    var a = compute(gross, rate, kirke, church, pension, R26);
    var b = compute(gross, rate, kirke, church, pension, R25);
    var next = compute(gross + 1000, rate, kirke, church, pension, R26);
    a.marginal = (a.net + 1000 - next.net) / 1000;
    a.kommuneName = m[0]; a.kommuneRate = m[1]; a.kirkeRate = m[2];
    a.net2025 = b.net; a.tax2025 = b.tax; a.diff = a.net - b.net;
    a.monthly2025 = b.net / 12;
    return a;
  }

  // net at other gross incomes, same settings
  function atGross(base, gross) {
    return calc({gross: gross, kommune: base.kommuneName, church: base.kirke > 0, pension: base.pension});
  }

  var api = { R26: R26, R25: R25, MUNI: MUNI, muni: muni, compute: compute, calc: calc, atGross: atGross };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  g.DKCalc = api;
})(typeof window !== 'undefined' ? window : globalThis);
