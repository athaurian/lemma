---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q051"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 11
question_label: "9.9 Exercise 11"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q051.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, find the Taylor polynomial of order 3 based at $a$ for the given function.

$$\tan x; \quad a = \frac{\pi}{6}$$

## Hint

Use $\tan' x=\sec^2 x=1+\tan^2 x$ to get the higher derivatives, and remember $\tan\frac{\pi}{6}=\frac{\sqrt{3}}{3}$ and $\sec^2\frac{\pi}{6}=\frac{4}{3}$.

## Solution

Let $h=x-\frac{\pi}{6}$ and $t=\tan\frac{\pi}{6}=\frac{\sqrt{3}}{3}$, so $\sec^2\frac{\pi}{6}=1+t^2=\frac{4}{3}$.

The derivatives are

$$f'=\sec^2 x,\qquad f''=2\sec^2 x\tan x,\qquad f'''=2\sec^4 x+4\sec^2 x\tan^2 x.$$

At $a$:

$$f(a)=\frac{\sqrt{3}}{3},\quad f'(a)=\frac{4}{3},\quad f''(a)=2\cdot\frac{4}{3}\cdot\frac{\sqrt{3}}{3}=\frac{8\sqrt{3}}{9},\quad f'''(a)=2\cdot\frac{16}{9}+4\cdot\frac{4}{3}\cdot\frac{1}{3}=\frac{16}{3}.$$

Therefore

$$P_3(x)=\frac{\sqrt{3}}{3}+\frac{4}{3}h+\frac{4\sqrt{3}}{9}h^2+\frac{8}{9}h^3,\qquad h=x-\frac{\pi}{6}.$$
