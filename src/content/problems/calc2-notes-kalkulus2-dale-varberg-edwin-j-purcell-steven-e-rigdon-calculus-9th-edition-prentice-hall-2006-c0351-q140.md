---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q140
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q140.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Important news is said to diffuse through an adult population of fixed size \(L\) at a time rate proportional to the number of people who have not heard the news. Five days after a scandal in City Hall was reported, a poll showed that half the people had heard it. How long will it take for 99% of the people to hear it?

## Hint

Model $N' = k(L - N)$ with $N(0) = 0$ and $N(5) = L/2$, then solve $N(t) = 0.99L$.

## Solution

Let $N(t)$ be the number who have heard the news. Then
$$\frac{dN}{dt} = k(L - N), \qquad N(0) = 0,$$
so $N(t) = L(1 - e^{-kt})$. From $N(5) = L/2$,
$$1 - e^{-5k} = \frac{1}{2} \implies k = \frac{\ln 2}{5}.$$
For $N(t) = 0.99L$,
$$e^{-kt} = 0.01 \implies t = \frac{\ln 100}{k} = \frac{5\ln 100}{\ln 2} \approx 33.2 \text{ days}.
