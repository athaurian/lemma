---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 12
question_label: "7.3 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \cos^{6} u \sin^{2} u \, du$$

## Hint

Write $\cos^{6}u\sin^{2}u = \cos^{6}u-\cos^{8}u$ and use the reduction formula for $\int \cos^{k}u\,du$.

## Solution

Since $\sin^{2}u = 1-\cos^{2}u$,

$$\int \cos^{6}u\sin^{2}u\,du = \int \cos^{6}u\,du - \int \cos^{8}u\,du.$$

The reduction formula $\displaystyle\int \cos^{k}u\,du = \frac{\cos^{k-1}u\sin u}{k}+\frac{k-1}{k}\int \cos^{k-2}u\,du$ gives

$$\int \cos^{6}u\,du = \frac{\cos^{5}u\sin u}{6}+\frac{5}{6}\int \cos^{4}u\,du = \frac{\cos^{5}u\sin u}{6}+\frac{5\cos^{3}u\sin u}{24}+\frac{5u}{16}+\frac{5\sin 2u}{32},$$

using $\int \cos^{2}u\,du = \frac{u}{2}+\frac{\sin 2u}{4}$, and

$$\int \cos^{8}u\,du = \frac{\cos^{7}u\sin u}{8}+\frac{7}{8}\int \cos^{6}u\,du.$$

So

$$\int \cos^{6}u\sin^{2}u\,du = \frac{1}{8}\int \cos^{6}u\,du - \frac{\cos^{7}u\sin u}{8},$$

$$\boxed{\int \cos^{6} u \sin^{2} u \, du = \frac{\cos^{5}u\sin u}{48}+\frac{5\cos^{3}u\sin u}{192}+\frac{5u}{128}+\frac{5\sin 2u}{256}-\frac{\cos^{7}u\sin u}{8}+C}$$
