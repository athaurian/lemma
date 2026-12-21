---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 574 / book p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

John is either happy or sad. If he is happy one day, then he is happy the next day four times out of five. If he is sad one day, then he is sad the next day one time out of three. Over the long term, what are the chances that John is happy on any given day?

## Hint

Build the $2 \times 2$ transition matrix with states "happy" and "sad", then find its steady-state vector.

## Solution

With state 1 = happy and state 2 = sad,
$$P = \begin{bmatrix} 4/5 & 1/3 \\ 1/5 & 2/3 \end{bmatrix},$$
whose entries are all positive, so the chain is regular. Solving $(I - P)q = 0$,
$$\frac{1}{5}q_1 - \frac{1}{3}q_2 = 0 \quad\Rightarrow\quad q_1 = \frac{5}{3}q_2.$$
With $q_1 + q_2 = 1$ this gives $q_2 = \frac{3}{8}$ and $q_1 = \frac{5}{8}$. Over the long term John is happy on $\frac{5}{8}$ of days.
