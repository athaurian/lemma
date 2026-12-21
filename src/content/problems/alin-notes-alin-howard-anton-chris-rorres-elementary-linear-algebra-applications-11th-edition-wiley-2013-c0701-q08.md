---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 8
question_label: "T3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise T3 of Section 10.16"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q66"
---

## Problem

Referring to the mouse population in Exercise T3 of Section 10.16, suppose that reducing the birthrates is not practical, so you instead decide to control the population by uniformly harvesting all of the age classes monthly.

(a) What fraction of the population must be harvested monthly to bring the mouse population to equilibrium eventually?

(b) What is the equilibrium age distribution vector under this uniform harvesting policy?

(c) The total number of mice in the original mouse population was 155. What would be the total number of mice after 5, 10, and 200 months under your uniform harvesting policy?

## Hint

Uniform harvesting multiplies $L$ by $(1-h)$, so the growth factor is $(1-h)\lambda_1$ and equilibrium requires $(1-h)\lambda_1 = 1$. The equilibrium distribution is the dominant eigenvector of $L$.

## Solution

The mouse Leslie matrix from Exercise T3 of Section 10.16 is
$$L = \begin{bmatrix} 0 & 0 & 1/2 & 4/5 & 3/10 & 0 \\ 4/5 & 0 & 0 & 0 & 0 & 0 \\ 0 & 9/10 & 0 & 0 & 0 & 0 \\ 0 & 0 & 9/10 & 0 & 0 & 0 \\ 0 & 0 & 0 & 4/5 & 0 & 0 \\ 0 & 0 & 0 & 0 & 3/10 & 0 \end{bmatrix}, \qquad \mathbf{x}^{(0)} = \begin{bmatrix} 50 \\ 40 \\ 30 \\ 20 \\ 10 \\ 5 \end{bmatrix}.$$

(a) The dominant eigenvalue of $L$ is $\lambda_1 \approx 1.008816$. Uniform harvesting replaces $L$ by $(1-h)L$, whose dominant eigenvalue is $(1-h)\lambda_1$. Equilibrium requires
$$(1-h)\lambda_1 = 1, \qquad h = 1 - \frac{1}{\lambda_1} \approx 0.008739,$$
so about $0.874\%$ of every age class is harvested monthly.

(b) The equilibrium distribution is the normalized dominant eigenvector of $L$:
$$\mathbf{x}_1 \approx \begin{bmatrix} 0.2645 \\ 0.2097 \\ 0.1871 \\ 0.1669 \\ 0.1324 \\ 0.0394 \end{bmatrix}.$$

(c) With $A = (1-h)L$ and $A^k\mathbf{x}^{(0)}$, the totals are approximately
$$\sum x^{(5)} \approx 161.36, \qquad \sum x^{(10)} \approx 165.58, \qquad \sum x^{(200)} \approx 165.64.$$
The population converges to a total of about $165.6$ mice.
