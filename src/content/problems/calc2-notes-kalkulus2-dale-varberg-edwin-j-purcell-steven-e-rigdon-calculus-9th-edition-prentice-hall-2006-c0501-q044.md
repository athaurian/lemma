---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 4
question_label: "9.9 Exercise 4"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q044.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = \tan x$$

## Hint

Use $\tan' x=\sec^2 x$ and $\sec^2 x = 1+\tan^2 x$ to differentiate four times, then evaluate at $0$.

## Solution

With $f'=\sec^2 x$, $f''=2\sec^2 x\tan x$, $f'''=2\sec^4 x+4\sec^2 x\tan^2 x$ and $f^{(4)}$ a similar expression, evaluating at $x=0$ gives $f(0)=0$, $f'(0)=1$, $f''(0)=0$, $f'''(0)=2$, $f^{(4)}(0)=0$. Hence

$$P_4(x)=x+\frac{2}{3!}x^3=x+\frac{1}{3}x^3.$$

Substituting $x=0.12$,

$$P_4(0.12)=0.12+\frac{0.001728}{3}=0.12+0.000576=0.120576.$$

Therefore $f(0.12)=\tan 0.12\approx 0.120576$ (the true value is $0.120578\ldots$).
