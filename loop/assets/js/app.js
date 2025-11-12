$(function(){
  var $input = $('#count');
  var $gen = $('#generate');
  var $clear = $('#clear');
  var $grid = $('#grid');
  var $msg = $('#message');

  function showMessage(text, isError){
    $msg.text(text || '');
    $msg.css('color', isError ? '#ffdede' : '#b9e6ff');
  }

  function clamp(n, min, max){ if(n < min) return min; if(n > max) return max; return n; }

  function randomHSL(){
    var h = Math.floor(Math.random() * 360);
    var s = 60 + Math.floor(Math.random() * 30);
    var l = 40 + Math.floor(Math.random() * 20);
    return {css: 'hsl(' + h + ' ' + s + '% ' + l + '%)', lightness: l};
  }

  function textColorForLightness(l){ if(l > 55) return '#051124'; return '#ffffff'; }

  function clearGrid(){ $grid.empty(); showMessage('', false); }

  function generate(n){
    clearGrid();
    n = Number(n) || 0;
    n = clamp(n, 1, 500);
    if(n <= 0){ showMessage('Please enter a number greater than 0', true); return; }
    for(var i = 1; i <= n; i++){
      var c = randomHSL();
      var $box = $('<div></div>');
      $box.addClass('box');
      $box.attr('tabindex', '0');
      $box.attr('role', 'img');
      $box.attr('aria-label', 'Color box ' + i);
      $box.css('background', c.css);
      $box.css('color', textColorForLightness(c.lightness));
      $box.css('animationDelay', (Math.random() * 1.6).toFixed(2) + 's');
      var $label = $('<div></div>');
      $label.addClass('label');
      $label.text('#' + i);
      $box.append($label);
      (function($b){
        $b.on('click', function(){
          $b.toggleClass('selected');
          if($b.hasClass('selected')){ $b.css('transform', 'translateY(-10px) scale(1.06)'); }
          else { $b.css('transform', ''); }
        });
        $b.on('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $b.click(); } });
      })($box);
      $grid.append($box);
    }
    showMessage('Generated ' + n + ' box' + (n > 1 ? 'es' : '') + '. Click a box to pop it.', false);
  }

  $gen.on('click', function(){
    var n = parseInt($input.val(), 10);
    if(isNaN(n)){ showMessage('Enter a valid number', true); return; }
    if(n > 500){ showMessage('Please choose 500 or fewer boxes', true); return; }
    generate(n);
  });

  $clear.on('click', function(){ clearGrid(); });

  $input.on('keydown', function(e){ if(e.key === 'Enter') { $gen.click(); } });

  generate(Number($input.val()) || 12);
});
