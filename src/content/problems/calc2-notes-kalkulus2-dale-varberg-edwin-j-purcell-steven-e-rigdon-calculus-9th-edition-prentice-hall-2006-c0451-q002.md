---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q002"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "8.3 Exercise 37"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

There is a subtlety in the definition of $\int_{-\infty}^{\infty} f(x)\,dx$ that is illustrated by the following: Show that

(a) $\int_{-\infty}^{\infty} \sin x\,dx$ diverges and

(b) $\lim_{a\to\infty} \int_{-a}^{a} \sin x\,dx = 0$.

## Hint

Write the improper integral as a sum of two one-sided limits and compare with the symmetric limit.

## Solution

(a) By definition,

$$\int_{-\infty}^{\infty} \sin x\,dx = \lim_{b\to\infty}\int_0^{b} \sin x\,dx + \lim_{c\to-\infty}\int_{c}^{0} \sin x\,dx.$$

But $\int_0^b \sin x\,dx = 1 - \cos b$, and $1-\cos b$ oscillates between $0$ and $2$ without approaching any value, so the first limit does not exist. Hence the improper integral diverges.

(b) Since $\sin$ is odd, $\int_{-a}^{a} \sin x\,dx = 0$ for every $a$, so

$$\lim_{a\to\infty} \int_{-a}^{a} \sin x\,dx = \lim_{a\to\infty} 0 = 0.$$

The symmetric limit (the Cauchy principal value) exists even though the improper integral diverges.
