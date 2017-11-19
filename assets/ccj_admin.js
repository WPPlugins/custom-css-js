jQuery(document).ready( function($) { 

    // Initialize the CodeMirror editor
    if ( $('#content').length > 0 ) {
        var options = {
            lineNumbers: true,
            mode: $("#content").attr('mode'),
            matchBrackets: true
        };
        if ( typeof CCJ !== 'undefined' && CCJ.scroll !== '0' ) {
            options['scrollbarStyle'] = "simple";
        }

        var editor = CodeMirror.fromTextArea(document.getElementById("content"), options);
    }
});

