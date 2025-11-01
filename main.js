
$(document).ready(function(){
    $(document).on('click','.option',function(){
        let questionNum = $(this).closest('.question').data('question');
        let answer = $(this).data('answer');

        $(this).closest('.question').find('.answer-display').text('(' + questionNum + ','+ answer + ')');
    });
});

let moreQuestions  = [
    {
                number: 6,
                question: "What is the smallest prime number?",
                options: {
                    a: "1",
                    b: "2",
                    c: "3",
                    d: "4"
                }
            },
            {
                number: 7,
                question: "How many continents are there?",
                options: {
                    a: "5",
                    b: "6",
                    c: "7",
                    d: "8"
                }
            },
            {
                number: 8,
                question: "Which is not a language",
                options: {
                    a: "Go",
                    b: "Python",
                    c: "Char",
                    d: "C++"
                }
            },
            {
                number: 9,
                question: "What is the 12^2?",
                options: {
                    a: "124",
                    b: "134",
                    c: "144",
                    d: "164"
                }
            },
            {
                number: 10,
                question: "What is square root of 121?",
                options: {
                    a: "12",
                    b: "14",
                    c: "11",
                    d: "15"
                }
            }
];

$('#more-questions').on('click',function(){
       let html ='';

       $.each(moreQuestions, function(index, q) {
                    html += '<div class="question" data-question="' + q.number + '">';
                    html += '<p>Question ' + q.number + ': ' + q.question + '</p>';
                    html += '<button class="option" data-answer="a">a) ' + q.options.a + '</button>';
                    html += '<button class="option" data-answer="b">b) ' + q.options.b + '</button>';
                    html += '<button class="option" data-answer="c">c) ' + q.options.c + '</button>';
                    html += '<button class="option" data-answer="d">d) ' + q.options.d + '</button>';
                    html += '<div class="answer-display"></div>';
                    html += '</div>';
                });
                
                $('#quiz-container').html(html);
            
})