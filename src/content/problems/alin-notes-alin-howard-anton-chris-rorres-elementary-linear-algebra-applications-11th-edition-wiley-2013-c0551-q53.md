---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.7, Exercise Set 10.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es107"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 600 / book p. 586)"
rubric_files: []
has_diagram: false
---

## Problem

4. Three neighbors have backyard vegetable gardens. Neighbor A grows tomatoes, neighbor B grows corn, and neighbor C grows lettuce. They agree to divide their crops among themselves as follows: A gets $\frac12$ of the tomatoes, $\frac13$ of the corn, and $\frac14$ of the lettuce. B gets $\frac13$ of the tomatoes, $\frac13$ of the corn, and $\frac14$ of the lettuce. C gets $\frac16$ of the tomatoes, $\frac13$ of the corn, $\frac12$ of the lettuce. What prices should the neighbors assign to their respective crops if the equilibrium condition of a closed economy is to be satisfied, and if the lowest-priced crop is to have a price of \$100?

## Hint

The exchange matrix has columns indexed by the crop and rows by the neighbor who receives it. Solve $Ep = p$ and then rescale so that the smallest price is 100.

## Solution

The exchange matrix is
$$E = \begin{bmatrix} 1/2 & 1/3 & 1/4 \\ 1/3 & 1/3 & 1/4 \\ 1/6 & 1/3 & 1/2 \end{bmatrix},$$
where column 1 (tomatoes) lists the fractions received by A, B, C, and similarly for corn and lettuce. Solving $(I - E)p = 0$ gives
$$p = s\begin{bmatrix} 9/8 \\ 15/16 \\ 1 \end{bmatrix} = \frac{s}{16}\begin{bmatrix} 18 \\ 15 \\ 16 \end{bmatrix}.$$
The lowest price is that of corn, $15s/16$. Setting it equal to $100$ gives $s = \frac{1600}{15} = \frac{320}{3}$. Therefore
$$\text{tomatoes } \$120, \qquad \text{corn } \$100, \qquad \text{lettuce } \$\frac{320}{3} \approx \$106.67.$$
