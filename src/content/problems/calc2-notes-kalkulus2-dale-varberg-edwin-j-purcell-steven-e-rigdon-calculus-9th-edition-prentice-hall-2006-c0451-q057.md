---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q057"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 45
question_label: "8.4 Exercise 45"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Is $\int_0^1 \frac{\sin x}{x}\,dx$ an improper integral? Explain.

## Hint

Decide whether the integrand is unbounded near $x=0$.

## Solution

No. Although $\frac{\sin x}{x}$ is undefined at $x=0$, it has the finite limit $\lim_{x\to0}\frac{\sin x}{x} = 1$, so it extends to a continuous (hence bounded) function on $[0,1]$. An improper integral requires either an infinite interval or an unbounded integrand (Section 8.4 treats "infinite integrands"), and neither occurs here. The integral is an ordinary proper integral, with the value at $x=0$ understood as $1$.