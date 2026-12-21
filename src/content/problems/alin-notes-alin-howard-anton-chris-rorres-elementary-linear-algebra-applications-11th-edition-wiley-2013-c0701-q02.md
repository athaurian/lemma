---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
---

## Problem

For the optimal sustainable harvesting policy described by Equations (13), find the vector $\mathbf{x}_1$ that specifies the age distribution of the population after each harvest. Also calculate the vector $L\mathbf{x}_1$ and verify that the optimal sustainable yield is $19.9\%$ of the population.

## Hint

With $h_1 = 0.522$ and $h_9 = 1$ (all other $h_i = 0$), use Equation (5) for $\mathbf{x}_1$ and Equation (1), $L\mathbf{x} - H L\mathbf{x} = \mathbf{x}$, for the yield. The yield is $1 - \sum x_i / \sum (L\mathbf{x})_i$.

## Solution

The sheep Leslie matrix has first row
$$(a_1, \ldots, a_{12}) = (.000,\ .045,\ .391,\ .472,\ .484,\ .546,\ .543,\ .502,\ .468,\ .459,\ .433,\ .421)$$
and subdiagonal $(b_1, \ldots, b_{11}) = (.845,\ .975,\ .965,\ .950,\ .926,\ .895,\ .850,\ .786,\ .691,\ .561,\ .370)$.

For the policy $h_1 = 0.522$, $h_9 = 1$, all other $h_i = 0$, Equation (5) gives, up to scale,
$$\mathbf{x}_1 = \begin{bmatrix} 1 \\ b_1 \\ b_1b_2 \\ \vdots \\ b_1b_2\cdots b_8 \\ 0 \\ \vdots \\ 0 \end{bmatrix} = \begin{bmatrix} 1.000 \\ .845 \\ .824 \\ .795 \\ .755 \\ .699 \\ .626 \\ .532 \\ 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}.$$
Here the entries from the ninth age class on vanish because the entire ninth class is harvested, $(1-h_9) = 0$.

Immediately before each harvest the distribution is
$$L\mathbf{x}_1 = \begin{bmatrix} a_1x_1 + \cdots + a_8x_8 \\ b_1x_1 \\ b_2x_2 \\ \vdots \\ b_8x_8 \\ 0 \\ \vdots \\ 0 \end{bmatrix} = \begin{bmatrix} 2.090 \\ .845 \\ .824 \\ .795 \\ .755 \\ .699 \\ .626 \\ .532 \\ .418 \\ 0 \\ 0 \\ 0 \end{bmatrix}.$$
The first entry is $\sum_{k=1}^{8} a_k b_1\cdots b_{k-1} = 2.0898$ and the ninth entry is $b_8x_8 = .4182$.

The totals are $\sum x_i \approx 6.0766$ and $\sum (L\mathbf{x}_1)_i \approx 7.5847$, so the harvested fraction is
$$1 - \frac{\sum x_i}{\sum (L\mathbf{x}_1)_i} = 1 - \frac{6.0766}{7.5847} \approx 0.1988,$$
that is, $19.9\%$ of the population, as claimed.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q02.py` rebuilds the sheep Leslie matrix, forms $\mathbf{x}_1$ and $L\mathbf{x}_1$, and checks the yield against $19.9\%$.
