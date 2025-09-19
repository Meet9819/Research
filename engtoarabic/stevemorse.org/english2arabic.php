<html> 
<head> 
    <script>charset="unicode";</script>
    <script language="javascript" src="engtoarabic/preamble.js" type="text/javascript" xml:space="preserve"></script>
    <script language="javascript" src="engtoarabic/script_steve.js" type="text/javascript" xml:space="preserve"></script>
    <script>
      function Transliterate() {
        var result = convertNow(document.myform.english.value);
        if (result == "") {
          result = "&nbsp;";
        }
        document.getElementById("arabic").innerHTML = "<font size='5'>" + result + "</font>";
        for (var i=0; i<decode.length; i++) {
          var from = decode[i][0];
          var to = decode[i][1];
          result = result.replace(RegExp(from, "g"), to);
        }
        document.getElementById("arabic_letters").innerHTML = result;
      }
    </script>
  </head>
  <body xtext=#003399   onload="document.myform.english.focus();">
    
    <form name=myform>
        English to Arabic 
        <input name="english" value="" size=50 onkeyup="Transliterate();">
        <div id="arabic">&nbsp;</div> 
    </form>

  </body>
</html>
