function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6VAmjU7rUnz":
        Script1();
        break;
      case "5Wp1ZwbmD55":
        Script2();
        break;
      case "6YXQkMCRSmp":
        Script3();
        break;
      case "63sTfYKmWmI":
        Script4();
        break;
      case "5c1oisjERSJ":
        Script5();
        break;
      case "5jSOF7DapR3":
        Script6();
        break;
  }
}

function Script1()
{
  var player = GetPlayer();

var today = new Date();

var formattedDate =
today.getDate().toString().padStart(2,'0') + "/" +
(today.getMonth()+1).toString().padStart(2,'0') + "/" +
today.getFullYear();

player.SetVar("date", formattedDate);
}

function Script2()
{
  var clabsPDFWindow=window.open('https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading','clabsPDFWindow'),xhttp=new XMLHttpRequest,targlink='https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MzA1M3w0NzA2fGMzMjBkZmVlZTg2NDNhZjcwNzRmNWE5OTVmNDExMzIz';xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&''!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement('form');a.setAttribute('method','post'),a.setAttribute('action',targlink+'&vardata=sent&method=post'),a.setAttribute('target','clabsPDFWindow'),document.body.appendChild(a),e.forEach(function(e){(newfield=document.createElement('input')).setAttribute('type','text'),newfield.setAttribute('name',e),newfield.setAttribute('value',btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage('loading','*'),a.submit(),document.body.removeChild(a),t.SetVar('stencilrendered',parseInt(t.GetVar('stencilrendered'))+1)}},xhttp.open('GET',targlink,!0),xhttp.send();
}

function Script3()
{
  var player = GetPlayer();

var today = new Date();

var formattedDate =
today.getDate().toString().padStart(2,'0') + "/" +
(today.getMonth()+1).toString().padStart(2,'0') + "/" +
today.getFullYear();

player.SetVar("date", formattedDate);
}

function Script4()
{
  var clabsPDFWindow=window.open('https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading','clabsPDFWindow'),xhttp=new XMLHttpRequest,targlink='https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MzA1M3w0NzA2fGMzMjBkZmVlZTg2NDNhZjcwNzRmNWE5OTVmNDExMzIz';xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&''!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement('form');a.setAttribute('method','post'),a.setAttribute('action',targlink+'&vardata=sent&method=post'),a.setAttribute('target','clabsPDFWindow'),document.body.appendChild(a),e.forEach(function(e){(newfield=document.createElement('input')).setAttribute('type','text'),newfield.setAttribute('name',e),newfield.setAttribute('value',btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage('loading','*'),a.submit(),document.body.removeChild(a),t.SetVar('stencilrendered',parseInt(t.GetVar('stencilrendered'))+1)}},xhttp.open('GET',targlink,!0),xhttp.send();
}

function Script5()
{
  var player = GetPlayer();

var today = new Date();

var formattedDate =
today.getDate().toString().padStart(2,'0') + "/" +
(today.getMonth()+1).toString().padStart(2,'0') + "/" +
today.getFullYear();

player.SetVar("date", formattedDate);
}

function Script6()
{
  var clabsPDFWindow=window.open('https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading','clabsPDFWindow'),xhttp=new XMLHttpRequest,targlink='https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MzA1M3w0NzA2fGMzMjBkZmVlZTg2NDNhZjcwNzRmNWE5OTVmNDExMzIz';xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&''!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement('form');a.setAttribute('method','post'),a.setAttribute('action',targlink+'&vardata=sent&method=post'),a.setAttribute('target','clabsPDFWindow'),document.body.appendChild(a),e.forEach(function(e){(newfield=document.createElement('input')).setAttribute('type','text'),newfield.setAttribute('name',e),newfield.setAttribute('value',btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage('loading','*'),a.submit(),document.body.removeChild(a),t.SetVar('stencilrendered',parseInt(t.GetVar('stencilrendered'))+1)}},xhttp.open('GET',targlink,!0),xhttp.send();
}

