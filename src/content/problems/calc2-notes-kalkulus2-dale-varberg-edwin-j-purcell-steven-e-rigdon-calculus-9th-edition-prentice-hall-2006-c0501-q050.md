---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q050"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 10
question_label: "9.9 Exercise 10"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q050.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, find the Taylor polynomial of order 3 based at $a$ for the given function.

$$\sin x; \quad a = \frac{\pi}{4}$$

## Hint

At $a=\pi/4$ both $\sin a$ and $\cos a$ equal $\sqrt{2}/2$, and the derivatives of $\sin x$ cycle with period four.

## Solution

Let $h=x-\frac{\pi}{4}$. Since $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$, the derivatives at $a$ are

$$f(a)=\frac{\sqrt{2}}{2},\quad f'(a)=\frac{\sqrt{2}}{2},\quad f''(a)=-\frac{\sqrt{2}}{2},\quad f'''(a)=-\frac{\sqrt{2}}{2}.$$

Hence

$$P_3(x)=\frac{\sqrt{2}}{2}\left(1+h-\frac{h^2}{2}-\frac{h^3}{6}\right),\qquad h=x-\frac{\pi}{4}.$$
