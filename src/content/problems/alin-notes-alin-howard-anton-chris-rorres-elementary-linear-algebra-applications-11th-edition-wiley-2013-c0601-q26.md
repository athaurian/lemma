---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 625 / book p. 611)"
rubric_files: []
references:
  - kind: section
    label: "Section 10.10, Equation (2)"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 620
    excerpt: "For case (b) of Figure 10.10.3 the nine interior mesh temperatures $t_1, \\ldots, t_9$ satisfy $t = Mt + b$ with $b = [1/2, 1/2, 0, 1/2, 0, 0, 3/4, 1/4, 1/4]^T$."
has_diagram: false
---

## Problem

Calculate the first two iterates $t^{(1)}$ and $t^{(2)}$ for case (b) of Figure 10.10.3 with nine interior mesh points [Equation (2)] when the initial iterate is chosen as
$$t^{(0)} = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 & 1 & 1 & 1 & 1 \end{bmatrix}^T.$$

## Hint

Use $t^{(k+1)} = Mt^{(k)} + b$ with the $9 \times 9$ matrix $M$ of Equation (2). The first iterate is the sum of the row sums of $M$ and $b$.

## Solution

From Equation (2),
$$M = \frac{1}{4}\begin{bmatrix} 0 & 1 & 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 1 & 0 & 1 & 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 & 0 & 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 & 0 & 1 & 0 \end{bmatrix}, \qquad b = \begin{bmatrix} 1/2 \\ 1/2 \\ 0 \\ 1/2 \\ 0 \\ 0 \\ 3/4 \\ 1/4 \\ 1/4 \end{bmatrix}.$$

With $t^{(0)}$ the all-ones vector, $Mt^{(0)}$ is the vector of row sums of $M$, namely $\frac14[1, 3, 2, 3, 4, 2, 2, 3, 2]^T$. Hence
$$t^{(1)} = Mt^{(0)} + b = \begin{bmatrix} 3/4 \\ 5/4 \\ 1/2 \\ 5/4 \\ 1 \\ 1/2 \\ 5/4 \\ 1 \\ 3/4 \end{bmatrix}.$$
Applying the iteration once more,
$$t^{(2)} = Mt^{(1)} + b = \begin{bmatrix} 13/16 \\ 9/8 \\ 9/16 \\ 11/8 \\ 13/16 \\ 7/16 \\ 21/16 \\ 1 \\ 5/8 \end{bmatrix} \approx \begin{bmatrix} .8125 \\ 1.125 \\ .5625 \\ 1.375 \\ .8125 \\ .4375 \\ 1.3125 \\ 1 \\ .625 \end{bmatrix}.$$
