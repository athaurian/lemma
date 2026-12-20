---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q39"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 39
question_label: "13.4 Exercise 39"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that

$$\int_{-\infty}^{\infty}\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}\,dx = 1$$

for all $\mu$ and for all $\sigma>0$. Hint: Use the result of Example 5.

## Hint

Substitute $u=(x-\mu)/\sigma$ and use $\int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-u^2/2}\,du = 1$ from Example 5.

## Solution

Let $u=(x-\mu)/\sigma$, so $x=\mu+\sigma u$ and $dx=\sigma\,du$. Then $$\int_{-\infty}^{\infty}\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}\,dx = \int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-u^2/2}\,du = 1$$ by the result of Example 5.
