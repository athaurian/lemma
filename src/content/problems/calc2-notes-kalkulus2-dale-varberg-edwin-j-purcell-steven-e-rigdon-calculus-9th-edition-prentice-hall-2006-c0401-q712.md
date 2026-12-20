---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q712"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 12
question_label: "8.1 Exercise 12"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q712.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0^+}\frac{7^{\sqrt{x}}-1}{2^{\sqrt{x}}-1}$$

## Hint

The form is $0/0$. Substitute $u=\sqrt{x}$ and use the standard limit $\lim_{u\to 0}\frac{a^u-1}{u}=\ln a$, or apply l'Hôpital's Rule directly.

## Solution

As $x\to 0^+$, $\sqrt{x}\to 0^+$, so $7^{\sqrt{x}}-1\to 0$ and $2^{\sqrt{x}}-1\to 0$. Put $u=\sqrt{x}$:

$$\frac{7^{\sqrt{x}}-1}{2^{\sqrt{x}}-1}=\frac{7^u-1}{2^u-1}=\frac{(7^u-1)/u}{(2^u-1)/u}\to\frac{\ln 7}{\ln 2}.$$

Directly by l'Hôpital's Rule, differentiating $a^{\sqrt{x}}$ as $a^{\sqrt{x}}\ln a\cdot\frac{1}{2\sqrt{x}}$,

$$\lim_{x\to 0^+}\frac{7^{\sqrt{x}}-1}{2^{\sqrt{x}}-1}=\lim_{x\to 0^+}\frac{7^{\sqrt{x}}\ln 7}{2^{\sqrt{x}}\ln 2}=\frac{\ln 7}{\ln 2}.$$

$$\boxed{\frac{\ln 7}{\ln 2}}$$