// see http://unicode.org/Public/MAPPINGS/ISO8859/8859-6.TXT for names of letters

var COMMA = "" // unicode 060c
var SEMI_COLON = "" // unicode 061b
var QUESTION_MARK = "" // unicode 061f
var HAMZA = "" // unicode 0621
var ALEF_MADDA_ABOVE = "" // unicode 0622
var ALEF_HAMZA_ABOVE = "" // unicode 0623
var WAW_HAMZA_ABOVE = "" // unicode 0624
var ALEF_HAMZA_BELOW = "" // unicode 0625
var YEH_HAMZA_ABOVE = "" // unicode 0626
var ALEF = "" // unicode 0627
var BEH = "" // unicode 0628
var TEH_MARBUTA = "" // unicode 0629
var TEH = "" // unicode 062a
var THEH = "" // unicode 062b
var JEEM = "" // unicode 062c
var HAH = "" // unicode 062d
var KHAH = "" // unicode 062e
var DAL = "" // unicode 062f
var THAL = "" // unicode 0630
var REH = "" // unicode 0631
var ZAIN = "" // unicode 0632
var SEEN= "" // unicode 0633
var SHEEN = "" // unicode 0634
var SAD = "" // unicode 0635
var DAD = "" // unicode 0636
var TAH = "" // unicode 0637
var ZAH = "" // unicode 0638
var AIN = "" // unicode 0639
var GHAIN = "" // unicode 063a
var TATWEEL = "" // unicode 0640
var FEH = "" // unicode 0641
var QAF = "" // unicode 0642
var KAF = "" // unicode 0643
var LAM = "" // unicode 0644
var MEEM = "" // unicode 0645
var NOON = "" // unicode 0646
var HEH = "" // unicode 0647
var WAW = "" // unicode 0648
var ALEF_MAKSURA = "" // unicode 0649
var YEH = "" // unicode 064a
var FATHATAN = "" // unicode 064b
var DAMMATAN = "" // unicode 064c
var KASRATAN = "" // unicode 064d
var FATHA = "" // unicode 064e
var DAMMA = "" // unicode 064f
var KASRA = "" // unicode 0650
var SHADDA = "" // unicode 0651
var SUKUN = "" // unicode 0652

// note iso-8859-6 and windows-1256 sections are commented out because they were
// causing errors with IE (worked fine with firefox and opera).  I don't know why
// that was happening, but since we are using the unicode encoding this is not a
// problem

if (charset == "iso-8859-6") {

  // see http://en.wikipedia.org/wiki/ISO_8859-6

/*
  COMMA = "¬" // ascii %ac,  unicode 060c
  SEMI_COLON = "º" // ascii %ba,  unicode 061b
  QUESTION_MARK = "¿" // ascii %bf,  unicode 061f
  HAMZA = "Á" // ascii %c1,  unicode 0621
  ALEF_MADDA_ABOVE = "Â" // ascii %c2,  unicode 0622
  ALEF_HAMZA_ABOVE = "Ã" // ascii %c3,  unicode 0623
  WAW_HAMZA_ABOVE = "Ä" // ascii %c4,  unicode 0624
  ALEF_HAMZA_BELOW = "Å" // ascii %c5,  unicode 0625
  YEH_HAMZA_ABOVE = "Æ" // ascii %c6,  unicode 0626
  ALEF = "Ç" // ascii %c7,  unicode 0627
  BEH = "È" // ascii %c8,  unicode 0628
  TEH_MARBUTA = "É" // ascii %c9,  unicode 0629
  TEH = "Ê" // ascii %ca,  unicode 062a
  THEH = "Ë" // ascii %cb,  unicode 062b
  JEEM = "Ì" // ascii %cc,  unicode 062c
  HAH = "Í" // ascii %cd,  unicode 062d
  KHAH = "Î" // ascii %ce,  unicode 062e
  DAL = "Ï" // ascii %cf,  unicode 062f
  THAL = "Ð" // ascii %do,  unicode 0630
  REH = "Ñ" // ascii %d1,  unicode 0631
  ZAIN = "Ò" // ascii %d2,  unicode 0632
  SEEN= "Ó" // ascii %d3,  unicode 0633
  SHEEN = "Ô" // ascii %d4,  unicode 0634
  SAD = "Õ" // ascii %d5,  unicode 0635
  DAD = "Ö" // ascii %d6,  unicode 0636
  TAH = "×" // ascii %d7,  unicode 0637
  ZAH = "Ø" // ascii %d8,  unicode 0638
  AIN = "Ù" // ascii %d9,  unicode 0639
  GHAIN = "Ú" // ascii %da,  unicode 063a
  TATWEEL = "à" // ascii %e0,  unicode 0640
  FEH = "á" // ascii %e1,  unicode 0641
  QAF = "â" // ascii %e2,  unicode 0642
  KAF = "ã" // ascii %e3,  unicode 0643
  LAM = "ä" // ascii %e4,  unicode 0644
  MEEM = "å" // ascii %e5,  unicode 0645
  NOON = "æ" // ascii %e6,  unicode 0646
  HEH = "ç" // ascii %e7,  unicode 0647
  WAW = "è" // ascii %e8,  unicode 0648
  ALEF_MAKSURA = "é" // ascii %e9,  unicode 0649
  YEH = "ê" // ascii %ea,  unicode 064a
  FATHATAN = "ë" // ascii %eb,  unicode 064b
  DAMMATAN = "ì" // ascii %ec,  unicode 064c
  KASRATAN = "í" // ascii %ed,  unicode 064d
  FATHA = "î" // ascii %ee,  unicode 064e
  DAMMA = "ï" // ascii %ef,  unicode 064f
  KASRA = "ð" // ascii %f0,  unicode 0650
  SHADDA = "ñ" // ascii %f1,  unicode 0651
  SUKUN = "ò" // ascii %f2,  unicode 0652
*/

} else if (charset == "windows-1256") {

  // see http://en.wikipedia.org/wiki/Windows-1256

/*
  COMMA = "¡" // ascii %a1,  unicode 060c
  SEMI_COLON = "º" // ascii %ba,  unicode 061b
  QUESTION_MARK = "¿" // ascii %bf,  unicode 061f
  HAMZA = "Á" // ascii %c1,  unicode 0621
  ALEF_MADDA_ABOVE = "Â" // ascii %c2,  unicode 0622
  ALEF_HAMZA_ABOVE = "Ã" // ascii %c3,  unicode 0623
  WAW_HAMZA_ABOVE = "Ä" // ascii %c4,  unicode 0624
  ALEF_HAMZA_BELOW = "Å" // ascii %c5,  unicode 0625
  YEH_HAMZA_ABOVE = "Æ" // ascii %c6,  unicode 0626
  ALEF = "Ç" // ascii %c7,  unicode 0627
  BEH = "È" // ascii %c8,  unicode 0628
  TEH_MARBUTA = "É" // ascii %c9,  unicode 0629
  TEH = "Ê" // ascii %ca,  unicode 062a
  THEH = "Ë" // ascii %cb,  unicode 062b
  JEEM = "Ì" // ascii %cc,  unicode 062c
  HAH = "Í" // ascii %cd,  unicode 062d
  KHAH = "Î" // ascii %ce,  unicode 062e
  DAL = "Ï" // ascii %cf,  unicode 062f
  THAL = "Ð" // ascii %do,  unicode 0630
  REH = "Ñ" // ascii %d1,  unicode 0631
  ZAIN = "Ò" // ascii %d2,  unicode 0632
  SEEN= "Ó" // ascii %d3,  unicode 0633
  SHEEN = "Ô" // ascii %d4,  unicode 0634
  SAD = "Õ" // ascii %d5,  unicode 0635
  DAD = "Ö" // ascii %d6,  unicode 0636
  TAH = "Ø" // ascii %d8,  unicode 0637
  ZAH = "Ù" // ascii %d9,  unicode 0638
  AIN = "Ú" // ascii %da,  unicode 0639
  GHAIN = "Û" // ascii %db,  unicode 063a
  TATWEEL = "Ü" // ascii %dc,  unicode 0640
  FEH = "Ý" // ascii %dd,  unicode 0641
  QAF = "Þ" // ascii %de,  unicode 0642
  KAF = "ß" // ascii %df,  unicode 0643
  LAM = "á" // ascii %e1,  unicode 0644
  MEEM = "ã" // ascii %e3,  unicode 0645
  NOON = "ä" // ascii %e4,  unicode 0646
  HEH = "å" // ascii %e5,  unicode 0647
  WAW = "æ" // ascii %e6,  unicode 0648
  ALEF_MAKSURA = "ì" // ascii %ec,  unicode 0649
  YEH = "í" // ascii %ed,  unicode 064a
  FATHATAN = "ð" // ascii %f0,  unicode 064b
  DAMMATAN = "ñ" // ascii %f1,  unicode 064c
  KASRATAN = "ò" // ascii %f2,  unicode 064d
  FATHA = "ó" // ascii %f3,  unicode 064e
  DAMMA = "õ" // ascii %f5,  unicode 064f
  KASRA = "ö" // ascii %f6,  unicode 0650
  SHADDA = "ø" // ascii %f8,  unicode 0651
  SUKUN = "ú" // ascii %fa,  unicode 0652
*/

} else if (charset == "unicode") {

  COMMA = String.fromCharCode(0x060c);
  SEMI_COLON = String.fromCharCode(0x061b);
  QUESTION_MARK = String.fromCharCode(0x061f);
  HAMZA = String.fromCharCode(0x0621);
  ALEF_MADDA_ABOVE = String.fromCharCode(0x0622);
  ALEF_HAMZA_ABOVE = String.fromCharCode(0x0623);
  WAW_HAMZA_ABOVE = String.fromCharCode(0x0624);
  ALEF_HAMZA_BELOW = String.fromCharCode(0x0625);
  YEH_HAMZA_ABOVE = String.fromCharCode(0x0626);
  ALEF = String.fromCharCode(0x0627);
  BEH = String.fromCharCode(0x0628);
  TEH_MARBUTA = String.fromCharCode(0x0629);
  TEH = String.fromCharCode(0x062a);
  THEH = String.fromCharCode(0x062b);
  JEEM = String.fromCharCode(0x062c);
  HAH = String.fromCharCode(0x062d);
  KHAH = String.fromCharCode(0x062e);
  DAL = String.fromCharCode(0x062f);
  THAL = String.fromCharCode(0x0630);
  REH = String.fromCharCode(0x0631);
  ZAIN = String.fromCharCode(0x0632);
  SEEN= String.fromCharCode(0x0633);
  SHEEN = String.fromCharCode(0x0634);
  SAD = String.fromCharCode(0x0635);
  DAD = String.fromCharCode(0x0636);
  TAH = String.fromCharCode(0x0637);
  ZAH = String.fromCharCode(0x0638);
  AIN = String.fromCharCode(0x0639);
  GHAIN = String.fromCharCode(0x063a);
  TATWEEL = String.fromCharCode(0x0640);
  FEH = String.fromCharCode(0x0641);
  QAF = String.fromCharCode(0x0642);
  KAF = String.fromCharCode(0x0643);
  LAM = String.fromCharCode(0x0644);
  MEEM = String.fromCharCode(0x0645);
  NOON = String.fromCharCode(0x0646);
  HEH = String.fromCharCode(0x0647);
  WAW = String.fromCharCode(0x0648);
  ALEF_MAKSURA = String.fromCharCode(0x0649);
  YEH = String.fromCharCode(0x064a);
  FATHATAN = String.fromCharCode(0x064b);
  DAMMATAN = String.fromCharCode(0x064c);
  KASRATAN = String.fromCharCode(0x064d);
  FATHA = String.fromCharCode(0x064e);
  DAMMA = String.fromCharCode(0x064f);
  KASRA = String.fromCharCode(0x0650);
  SHADDA = String.fromCharCode(0x0651);
  SUKUN = String.fromCharCode(0x0652);

} else {
  alert ("invalid charset");
}

var decode = [
  [COMMA, ", "], // unicode 060c
  [SEMI_COLON, "; "], // unicode 061b
  [QUESTION_MARK, "? "], // unicode 061f
  [HAMZA, "hamza "], // unicode 0621
  [ALEF_MADDA_ABOVE, "alef-madda-above "], // unicode 0622
  [ALEF_HAMZA_ABOVE, "alef-hamza-above "], // unicode 0623
  [WAW_HAMZA_ABOVE, "waw-hamza-above "], // unicode 0624
  [ALEF_HAMZA_BELOW, "alef-hamza-below "], // unicode 0625
  [YEH_HAMZA_ABOVE, "yeh-hamza-above "], // unicode 0626
  [ALEF, "alef "], // unicode 0627
  [BEH, "beh "], // unicode 0628
  [TEH_MARBUTA, "teh-marbuta "], // unicode 0629
  [TEH, "teh "], // unicode 062a
  [THEH, "theh "], // unicode 062b
  [JEEM, "jeem "], // unicode 062c
  [HAH, "hah "], // unicode 062d
  [KHAH, "khah "], // unicode 062e
  [DAL, "dal "], // unicode 062f
  [THAL, "thal "], // unicode 0630
  [REH, "reh "], // unicode 0631
  [ZAIN, "zain "], // unicode 0632
  [SEEN, "seen "], // unicode 0633
  [SHEEN, "sheen "], // unicode 0634
  [SAD, "sad "], // unicode 0635
  [DAD, "dad "], // unicode 0636
  [TAH, "tah "], // unicode 0637
  [ZAH, "zah "], // unicode 0638
  [AIN, "ain "], // unicode 0639
  [GHAIN, "ghain "], // unicode 063a
  [TATWEEL, "tatweel "], // unicode 0640
  [FEH, "feh "], // unicode 0641
  [QAF, "qaf "], // unicode 0642
  [KAF, "kaf "], // unicode 0643
  [LAM, "lam "], // unicode 0644
  [MEEM, "meem "], // unicode 0645
  [NOON, "noon "], // unicode 0646
  [HEH, "heh "], // unicode 0647
  [WAW, "waw "], // unicode 0648
  [ALEF_MAKSURA, "alef-maksura "], // unicode 0649
  [YEH, "yeh "], // unicode 064a
  [FATHATAN, "fathatan "], // unicode 064b
  [DAMMATAN, "dammatan "], // unicode 064c
  [KASRATAN, "kasratan "], // unicode 064d
  [FATHA, "fatha "], // unicode 064e
  [DAMMA, "damma "], // unicode 064f
  [KASRA, "kasra "], // unicode 0650
  [SHADDA, "shadda "], // unicode 0651
  [SUKUN, "sukun "], // unicode 0652
  ["  ", "&nbsp;&nbsp;&nbsp;"]
];
