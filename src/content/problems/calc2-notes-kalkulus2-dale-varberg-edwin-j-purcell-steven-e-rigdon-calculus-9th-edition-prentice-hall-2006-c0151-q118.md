---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q118
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q118.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

If $F(x)=Q(R(x))$, $R(x)=\cos x$, and $Q(R)=R^3$, find $F'(x)$.

## Hint

Compose first: $F(x)=\cos^3 x$. Then use the chain rule, or the chain rule in the form $F'(x)=Q'(R(x))R'(x)$.

## Solution

Since $R(x)=\cos x$ and $Q(R)=R^3$,

$$F(x)=Q(R(x))=(\cos x)^3=\cos^3 x .$$

By the chain rule,

$$F'(x)=3\cos^2 x\cdot(-\sin x)=\boxed{-3\cos^2 x\,\sin x}.$$

(Equivalently, $Q'(R)=3R^2$ and $R'(x)=-\sin x$, so $F'(x)=3\cos^2 x\,(-\sin x)$.)
