---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q262"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "9.2 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q262.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

36. Tom and Joel are good runners, both able to run at a constant speed of 10 miles per hour. Their amazing dog Trot can do even better; he runs at 20 miles per hour. Starting from towns 60 miles apart, Tom and Joel run toward each other while Trot runs back and forth between them. How far does Trot run by the time the boys meet? Assume that Trot started with Tom running toward Joel and that he is able to make instant turnarounds. Solve the problem two ways.

(a) Use a geometric series.

(b) Find a shorter way to do the problem.

## Hint

(a) After each leg, the gap between the boys shrinks by a fixed factor. (b) How long do the boys run before meeting?

## Solution

**(a)** Tom and Joel approach each other at $10 + 10 = 20$ miles per hour, so the gap of $60$ miles shrinks by $20$ miles each hour. On the first leg Trot runs from Tom toward Joel at $20$ mph while Joel runs toward him at $10$ mph, so the gap closes at $30$ mph, and the leg lasts $\frac{60}{30} = 2$ hours. Trot covers $20 \cdot 2 = 40$ miles.

After that leg the gap is $60 - 20 \cdot 2 = 20$ miles. Trot turns and runs back at $20$ mph toward Tom, who approaches at $10$ mph, so the next leg lasts $\frac{20}{30}$ hours and covers $20 \cdot \frac{20}{30} = \frac{40}{3}$ miles. Each leg is $\frac{1}{3}$ of the previous one, so the total is

$$40 + \frac{40}{3} + \frac{40}{9} + \cdots = \frac{40}{1-\frac{1}{3}} = 60 \text{ miles}.$$

**(b)** The boys meet after $\frac{60}{20} = 3$ hours. Trot runs the whole time at $20$ mph, so he covers $3 \cdot 20 = 60$ miles.
