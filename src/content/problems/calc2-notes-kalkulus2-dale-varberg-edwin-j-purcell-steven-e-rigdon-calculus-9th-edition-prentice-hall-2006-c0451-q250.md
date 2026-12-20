---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q250"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 24
question_label: "9.2 Exercise 24"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q250.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

24. Show that $\displaystyle\sum_{k=2}^{\infty} \ln\left(1 - \frac{1}{k^{2}}\right) = -\ln 2$.

## Hint

Factor $1-\frac{1}{k^2} = \frac{(k-1)(k+1)}{k^2}$ and telescope.

## Solution

Factor and use $\ln \frac{(k-1)(k+1)}{k^2} = \ln(k-1) - 2\ln k + \ln(k+1)$:

$$S_n = \sum_{k=2}^{n} \ln\!\left(\frac{(k-1)(k+1)}{k^{2}}\right) = \ln\left(\prod_{k=2}^{n} \frac{(k-1)(k+1)}{k^{2}}\right).$$

The product telescopes:

$$\prod_{k=2}^{n} \frac{(k-1)(k+1)}{k^{2}} = \frac{(1 \cdot 2 \cdots (n-1))\,(3 \cdot 4 \cdots (n+1))}{(2 \cdot 3 \cdots n)^{2}} = \frac{1 \cdot (n+1)}{2 \cdot n}.$$

Therefore

$$S_n = \ln \frac{n+1}{2n} \longrightarrow \ln \frac{1}{2} = -\ln 2,$$

which proves the claim.
