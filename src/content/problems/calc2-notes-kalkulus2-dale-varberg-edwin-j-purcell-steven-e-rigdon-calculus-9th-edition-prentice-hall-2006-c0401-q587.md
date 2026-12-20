---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q587"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 25
question_label: "7.7 Sample Test Problem 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q587.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \sin\frac{3x}{2}\cos\frac{x}{2}\,dx$$

## Hint

Use the product-to-sum identity $\sin A\cos B = \frac12[\sin(A+B)+\sin(A-B)]$.

## Solution

Since

$$\sin\frac{3x}{2}\cos\frac{x}{2} = \frac12\left(\sin 2x+\sin x\right),$$

we get

$$\int\sin\frac{3x}{2}\cos\frac{x}{2}\,dx = \frac12\left(-\frac{\cos 2x}{2}-\cos x\right)+C = \boxed{-\frac{\cos 2x}{4}-\frac{\cos x}{2}+C}$$
