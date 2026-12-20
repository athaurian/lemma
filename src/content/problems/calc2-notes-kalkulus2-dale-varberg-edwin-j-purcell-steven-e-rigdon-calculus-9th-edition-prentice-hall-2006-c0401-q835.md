---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q835"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 35
question_label: "8.2 Exercise 35"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q835.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \infty} e^{\cos x}$$

## Hint

$\cos x$ oscillates between $-1$ and $1$ as $x \to \infty$. Compare the values at $x = 2k\pi$ and $x = (2k+1)\pi$.

## Solution

As $x \to \infty$ the function $\cos x$ does not have a limit: it oscillates between $-1$ and $1$. Concretely, take the two sequences

$$x_k = 2k\pi \quad\text{and}\quad t_k = (2k+1)\pi, \qquad k \to \infty$$

Both tend to $\infty$, but

$$e^{\cos x_k} = e^{1} = e, \qquad e^{\cos t_k} = e^{-1}$$

Since the two sequences give different values, $e^{\cos x}$ has no limit as $x \to \infty$.

$$\boxed{\text{Does not exist}}$$
