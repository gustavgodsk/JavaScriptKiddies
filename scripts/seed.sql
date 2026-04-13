--
-- PostgreSQL database dump
--

\restrict 2gM5uYVLuI7Hd8cfeHOxA0f8li0odAeQXIcMkAgEbZgrkL3N5YvZwQVjmpexw7P

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: difficulties; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.difficulties (id, title, level, color) VALUES ('easy', 'Easy', 1, 'green');
INSERT INTO public.difficulties (id, title, level, color) VALUES ('medium', 'Medium', 2, 'orange');
INSERT INTO public.difficulties (id, title, level, color) VALUES ('hard', 'Hard', 3, 'red');
INSERT INTO public.difficulties (id, title, level, color) VALUES ('question_mark', '???', 5, 'purple');
INSERT INTO public.difficulties (id, title, level, color) VALUES ('cooked', 'Cooked', 4, 'brown');


--
-- Data for Name: languages; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.languages (id, title, code, icon_code) VALUES ('python', 'Python 3', 'py', 'devicon:python');
INSERT INTO public.languages (id, title, code, icon_code) VALUES ('javascript', 'JavaScript', 'js', 'devicon:javascript');
INSERT INTO public.languages (id, title, code, icon_code) VALUES ('java', 'Java 21', 'java', 'devicon:java');
INSERT INTO public.languages (id, title, code, icon_code) VALUES ('cpp', 'C++ 20', 'cpp', 'devicon:cplusplus');


--
-- Data for Name: questions; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (6, 'The Dangling Pointer', 'What is the fundamental issue with the following C++ code?', 'int* createInt() {
    int x = 10;
    return &x;
}', 605, 252, 'cpp', 'hard', 'The variable `x` is a local variable allocated on the stack. When the function returns, `x` is destroyed, making the returned pointer a "dangling pointer" pointing to invalid memory.', 'cpp-memory-leak-r3t8u');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (4, 'Method Overriding vs Overloading', 'Which of the following statements is true regarding method overriding in Java?', NULL, 456, 311, 'java', 'medium', 'Method overriding occurs when a subclass provides a specific implementation of a method that is already provided by its parent class. It requires the exact same method signature.', 'java-method-overriding-z7x1c');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (1, 'List Data Type', 'What will be the output of the following code snippet?', 'print(type([]))', 163, 123, 'python', 'easy', 'py explanation 234', 'list-data-type');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (8, 'Promise.all Behavior', 'If you pass an array of three Promises to `Promise.all()`, and the second one rejects, what happens?', 'const p1 = Promise.resolve(1);
const p2 = Promise.reject("Error!");
const p3 = Promise.resolve(3);

Promise.all([p1, p2, p3])
  .then(console.log)
  .catch(console.error);', 543, 384, 'javascript', 'medium', '`Promise.all` fails fast. If any of the inputted promises reject, the entire `Promise.all` immediately rejects with the reason of the first rejected promise.', 'js-promise-all-b5h7j');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (5, 'Static Variable Scope', 'What is the output of this Java code?', 'class Counter {
    static int count = 0;
    Counter() { count++; }
}
public class Main {
    public static void main(String[] args) {
        Counter c1 = new Counter();
        Counter c2 = new Counter();
        System.out.println(Counter.count);
    }
}', 399, 296, 'java', 'medium', 'Static variables are shared among all instances of a class. Creating two instances increments the shared `count` variable twice.', 'java-static-variables-m9w4y');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (2, 'Filtering Arrays', 'Which method creates a new array with all elements that pass the test implemented by the provided function?', NULL, 319, 199, 'javascript', 'medium', 'js explanation 3512345', 'filtering-arrays');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (7, 'Smart Pointers', 'Which smart pointer enforces exclusive ownership of an object in C++?', '#include <memory>
// Which pointer type should replace ???
???<int> ptr = std::make_unique<int>(10);', 427, 352, 'cpp', 'cooked', '`std::unique_ptr` enforces exclusive ownership. It cannot be copied, only moved, ensuring that exactly one pointer owns the memory resource at any given time.', 'cpp-unique-ptr-f6k2a');
INSERT INTO public.questions (id, title, description, code_snippet, total_attempts, correct_attempts, language_id, difficulty_id, explanation, slug) VALUES (9, 'Async Function Return Types', 'What type of value is ALWAYS returned by a function declared with the `async` keyword?', 'async function getNumber() {
  return 42;
}', 677, 600, 'javascript', 'question_mark', 'An `async` function always wraps its return value in a Promise. If you return a non-Promise value (like 42), it implicitly wraps it in a resolved Promise.', 'js-async-return-c1d9e');


--
-- Data for Name: choices; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (1, 1, '<class ''list''>', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (2, 1, '<class ''array''>', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (3, 1, '<class ''dict''>', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (4, 1, '<class ''tuple''>', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (5, 2, 'Array.prototype.map()', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (6, 2, 'Array.prototype.reduce()', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (7, 2, 'Array.prototype.filter()', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (8, 2, 'Array.prototype.forEach()', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (13, 4, 'It must have a different return type.', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (14, 4, 'It requires the exact same method signature as the parent.', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (15, 4, 'It can only be done inside interfaces.', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (16, 4, 'It is resolved at compile-time.', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (17, 5, '0', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (18, 5, '1', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (19, 5, '2', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (20, 5, 'Compilation Error', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (21, 6, 'It causes a memory leak.', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (22, 6, 'It returns a dangling pointer to stack memory.', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (23, 6, 'It fails to compile.', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (24, 6, 'It is perfectly valid C++ code.', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (25, 7, 'std::shared_ptr', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (26, 7, 'std::weak_ptr', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (27, 7, 'std::unique_ptr', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (28, 7, 'std::auto_ptr', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (29, 8, 'It waits for p3 to finish, then rejects with "Error!".', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (30, 8, 'It immediately rejects with "Error!".', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (31, 8, 'It returns an array: [1, Error, 3].', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (32, 8, 'It ignores the error and returns [1, 3].', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (33, 9, 'A Number', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (34, 9, 'An Object', false);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (35, 9, 'A Promise', true);
INSERT INTO public.choices (id, question_id, choice_text, is_correct) VALUES (36, 9, 'undefined', false);


--
-- Data for Name: quizzes; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.quizzes (id, title, description, language_id, difficulty_id, slug) VALUES (1, 'Python Basics', 'Test your knowledge of core Python concepts.', 'python', 'easy', 'python-basics');
INSERT INTO public.quizzes (id, title, description, language_id, difficulty_id, slug) VALUES (2, 'JS Array Mastery', 'Intermediate questions about JavaScript array methods.', 'javascript', 'medium', 'js-array-mastery');
INSERT INTO public.quizzes (id, title, description, language_id, difficulty_id, slug) VALUES (3, 'Java Object-Oriented Principles', 'Test your knowledge of inheritance, polymorphism, and encapsulation in Java.', 'java', 'medium', 'java-oop-principles-k8m2b');
INSERT INTO public.quizzes (id, title, description, language_id, difficulty_id, slug) VALUES (4, 'C++ Memory Management', 'Deep dive into pointers, references, and smart pointers in modern C++.', 'cpp', 'hard', 'cpp-memory-management-p4q9x');
INSERT INTO public.quizzes (id, title, description, language_id, difficulty_id, slug) VALUES (5, 'JavaScript Asynchronous Programming', 'Master Promises, async/await, and the event loop.', 'javascript', 'medium', 'js-async-programming-v2n5l');


--
-- Data for Name: quiz_question_connections; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (5, 9);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (5, 8);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (1, 1);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (4, 7);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (2, 2);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (4, 6);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (3, 5);
INSERT INTO public.quiz_question_connections (quiz_id, question_id) VALUES (3, 4);


--
-- Name: choices_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.choices_id_seq', 36, true);


--
-- Name: questions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.questions_id_seq', 9, true);


--
-- Name: quizzes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.quizzes_id_seq', 5, true);


--
-- PostgreSQL database dump complete
--

\unrestrict 2gM5uYVLuI7Hd8cfeHOxA0f8li0odAeQXIcMkAgEbZgrkL3N5YvZwQVjmpexw7P

