---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
---

## Problem

Let a certain animal population be divided into three 1-year age classes and have as its Leslie matrix
$$L = \begin{bmatrix} 0 & 4 & 3 \\ 1/2 & 0 & 0 \\ 0 & 1/4 & 0 \end{bmatrix}.$$

(a) Find the yield and the age distribution vector after each harvest if the same fraction of each of the three age classes is harvested every year.

(b) Find the yield and the age distribution vector after each harvest if only the youngest age class is harvested every year. Also, find the fraction of the youngest age class that is harvested.

## Hint

The sustainable harvesting fraction is fixed by the dominant eigenvalue for uniform harvesting and by the net reproduction rate for youngest-class harvesting: $\lambda_1 = 1/(1-h)$ and $R = 1/(1-h)$ respectively. The post-harvest age distribution is the corresponding normalized eigenvector.

## Solution

Write $b_1 = 1/2$, $b_2 = 1/4$, $a_1 = 0$, $a_2 = 4$, $a_3 = 3$.

(a) The characteristic polynomial is
$$\det(\lambda I - L) = \lambda^3 - 2\lambda - \frac{3}{8} = \frac{(2\lambda-3)(4\lambda^2+6\lambda+1)}{8},$$
so the dominant eigenvalue is $\lambda_1 = 3/2$. The sustainable harvest fraction is
$$h = 1 - \frac{1}{\lambda_1} = 1 - \frac{2}{3} = \frac{1}{3},$$
so the yield is $33.3\%$ of each age class, hence $33.3\%$ of the population. A corresponding eigenvector is
$$\mathbf{x}_1 \propto \begin{bmatrix} 1 \\ b_1/\lambda_1 \\ b_1b_2/\lambda_1^2 \end{bmatrix} = \begin{bmatrix} 1 \\ 1/3 \\ 1/18 \end{bmatrix},$$
and normalized so the entries sum to one it is
$$\mathbf{x}_1 = \begin{bmatrix} 18/25 \\ 6/25 \\ 1/25 \end{bmatrix} = \begin{bmatrix} 0.72 \\ 0.24 \\ 0.04 \end{bmatrix}.$$
This is the age distribution after each harvest, up to the overall population size.

(b) The net reproduction rate is
$$R = a_1 + a_2b_1 + a_3b_1b_2 = 0 + 4\cdot\frac{1}{2} + 3\cdot\frac{1}{2}\cdot\frac{1}{4} = 2 + \frac{3}{8} = \frac{19}{8}.$$
The fraction of the youngest class harvested is
$$h_1 = 1 - \frac{1}{R} = 1 - \frac{8}{19} = \frac{11}{19} \approx 0.579,$$
that is, about $57.9\%$. The post-harvest age distribution is proportional to
$$\mathbf{x}_1 = \begin{bmatrix} 1 \\ b_1 \\ b_1b_2 \end{bmatrix} = \begin{bmatrix} 1 \\ 1/2 \\ 1/8 \end{bmatrix},$$
or normalized, $\mathbf{x}_1 = \begin{bmatrix} 8/13 \\ 4/13 \\ 1/13 \end{bmatrix} \approx \begin{bmatrix} 0.615 \\ 0.308 \\ 0.077 \end{bmatrix}$.

Immediately before each harvest the distribution is
$$L\mathbf{x}_1 = \begin{bmatrix} 19/8 \\ 1/2 \\ 1/8 \end{bmatrix}, \qquad \sum L\mathbf{x}_1 = 3,$$
so the youngest class is $19/24$ of the population. The overall yield is therefore
$$h_1\cdot\frac{19}{24} = \frac{11}{19}\cdot\frac{19}{24} = \frac{11}{24} \approx 0.458,$$
about $45.8\%$ of the population, higher than the uniform policy in part (a).
