---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q052"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 12
question_label: "9.9 Exercise 12"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q052.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, find the Taylor polynomial of order 3 based at $a$ for the given function.

$$\sec x; \quad a = \frac{\pi}{4}$$

## Hint

Differentiate $\sec x$ three times using $\sec' x=\sec x\tan x$, and use $\sec\frac{\pi}{4}=\tan\frac{\pi}{4}=\sqrt{2}$.

## Solution

Let $h=x-\frac{\pi}{4}$ and $s=\sec\frac{\pi}{4}=\sqrt{2}$, $u=\tan\frac{\pi}{4}=1$. The derivatives are

$$f'=\sec x\tan x,\qquad f''=\sec x\tan^2 x+\sec^3 x,\qquad f'''=\sec x\tan^3 x+5\sec^3 x\tan x.$$

At $a$:

$$f(a)=\sqrt{2},\quad f'(a)=\sqrt{2},\quad f''(a)=\sqrt{2}+2\sqrt{2}=3\sqrt{2},\quad f'''(a)=\sqrt{2}+5\cdot 2\sqrt{2}=11\sqrt{2}.$$

Therefore

$$P_3(x)=\sqrt{2}\left(1+h+\frac{3}{2}h^2+\frac{11}{6}h^3\right),\qquad h=x-\frac{\pi}{4}.$$
