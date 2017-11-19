jQuery(document).ready( function($) { 

    // Initialize the CodeMirror editor
    if ( $('#content').length > 0 ) {
        var content_mode = $("#content").attr('mode');
        if ( content_mode == 'html' ) {
              var content_mode = {
                name: "htmlmixed",
                scriptTypes: [{matches: /\/x-handlebars-template|\/x-mustache/i,
                mode: null}]
                 };
        }
        var options = {
            lineNumbers: true,
            mode: content_mode,
            matchBrackets: true
        };
        if ( typeof CCJ !== 'undefined' && CCJ.scroll !== '0' ) {
            options['scrollbarStyle'] = "simple";
        }

        var editor = CodeMirror.fromTextArea(document.getElementById("content"), options);
    }
});

