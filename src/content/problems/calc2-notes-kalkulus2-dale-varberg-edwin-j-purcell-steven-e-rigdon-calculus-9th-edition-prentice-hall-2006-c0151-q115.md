---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q115
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q115.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $g'''(1)$ if $g(r)=\cos^3 5r$.

## Hint

Differentiate three times with the chain rule and product rule, then substitute $r=1$ and keep the values $\sin 5$ and $\cos 5$ exact.

## Solution

Differentiate successively:

$$g'(r)=3\cos^2 5r\cdot(-5\sin 5r)=-15\cos^2 5r\,\sin 5r,$$

$$g''(r)=-15\left[2\cos 5r\,(-5\sin 5r)\sin 5r+\cos^2 5r\cdot 5\cos 5r\right]=150\cos 5r\,\sin^2 5r-75\cos^3 5r,$$

$$g'''(r)=150\left[-5\sin^3 5r+10\sin 5r\,\cos^2 5r\right]+1125\cos^2 5r\,\sin 5r$$

$$=-750\sin^3 5r+2625\sin 5r\,\cos^2 5r .$$

At $r=1$:

$$\boxed{g'''(1)=-750\sin^3 5+2625\sin 5\,\cos^2 5\approx 458.8}.$$
