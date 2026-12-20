---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q732"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "8.1 Exercise 32"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q732.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Determine constants $a$, $b$, and $c$ so that

$$\lim_{x\to 1}\frac{ax^4+bx^3+1}{(x-1)\sin\pi x}=c$$

## Hint

The denominator equals $0$ at $x=1$. For a finite limit the numerator must also equal $0$ at $x=1$, and then the limit is the ratio of the second derivatives.

## Solution

Let $N(x)=ax^4+bx^3+1$ and $D(x)=(x-1)\sin\pi x$. Since $D(1)=0$ and the limit is finite, we need $N(1)=0$:

$$a+b+1=0.$$

With that, the form is $0/0$ and one application of l'Hôpital's Rule gives $\frac{N'(1)}{D'(1)}$, which must be finite. Since $D'(x)=\sin\pi x+\pi(x-1)\cos\pi x$, we get $D'(1)=0$, so also

$$N'(1)=4a+3b=0.$$

Solving $a+b=-1$ and $4a+3b=0$ gives $a=3$, $b=-4$. For these values $N(x)=3x^4-4x^3+1$, $N'(1)=0$, $N''(1)=36-24=12$, and $D''(1)=2\pi\cos\pi-0=-2\pi$, so a second application of l'Hôpital's Rule gives

$$c=\frac{N''(1)}{D''(1)}=\frac{12}{-2\pi}=-\frac{6}{\pi}.$$

$$\boxed{a=3,\quad b=-4,\quad c=-\frac{6}{\pi}}$$