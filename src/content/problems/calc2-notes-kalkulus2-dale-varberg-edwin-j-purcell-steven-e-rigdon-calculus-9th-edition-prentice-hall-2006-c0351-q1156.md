---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1156
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 56
question_label: '56'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1156.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

56. Establish the identity
$$\sec x = \frac{\sin x}{\cos x} + \frac{\cos x}{1 + \sin x}$$
and then use it to derive the formula
$$\int \sec x\,dx = \ln|\sec x + \tan x| + C.$$

## Hint

Combine the two fractions over the common denominator $\cos x(1 + \sin x)$ and use $\sin^2 x + \cos^2 x = 1$.

## Solution

Combining the fractions,
$$\frac{\sin x}{\cos x} + \frac{\cos x}{1+\sin x} = \frac{\sin x(1+\sin x) + \cos^2x}{\cos x(1+\sin x)} = \frac{\sin x + 1}{\cos x(1+\sin x)} = \frac{1}{\cos x} = \sec x.$$
Therefore
$$\int \sec x\,dx = \int \frac{\sin x}{\cos x}dx + \int \frac{\cos x}{1+\sin x}dx = -\ln|\cos x| + \ln|1+\sin x| = \ln\left|\frac{1+\sin x}{\cos x}\right|.$$
Since $\frac{1+\sin x}{\cos x} = \sec x + \tan x$, this is $\ln|\sec x + \tan x| + C$.
