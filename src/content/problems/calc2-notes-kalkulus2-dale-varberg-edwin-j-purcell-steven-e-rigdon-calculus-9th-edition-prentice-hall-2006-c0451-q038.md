---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 26
question_label: "8.4 Exercise 26"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q038.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{-3}^{-1} \frac{dx}{x\sqrt{\ln(-x)}}$$

## Hint

Substitute $u = -x$ to make the logarithm positive, then use $\int du/(u\sqrt{\ln u}) = 2\sqrt{\ln u}$.

## Solution

Let $u = -x$, $dx = -du$. As $x$ runs from $-3$ to $-1$, $u$ runs from $3$ to $1$, and

$$\int_{-3}^{-1} \frac{dx}{x\sqrt{\ln(-x)}} = \int_3^1 \frac{du}{u\sqrt{\ln u}} = \left[2\sqrt{\ln u}\right]_3^1 = 0 - 2\sqrt{\ln 3} = -2\sqrt{\ln 3}.$$

The improper point is $u=1$ (i.e. $x=-1$), where the antiderivative has the finite limit $0$. The integral converges to $-2\sqrt{\ln 3}$.