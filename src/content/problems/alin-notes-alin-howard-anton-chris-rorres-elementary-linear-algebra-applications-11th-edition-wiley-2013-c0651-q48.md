---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
---

## Problem

Suppose that a breeder has an animal population in which 25% of the population are carriers of an autosomal recessive disease. If the breeder allows the animals to mate irrespective of their genotype, use Equation (9) to calculate the number of generations required for the percentage of carriers to fall from 25% to 10%. If the breeder instead implements the controlled-mating program determined by Equation (8), what will the percentage of carriers be after the same number of generations?

## Hint

For random mating iterate $b_n=\dfrac{b_{n-1}}{1+b_{n-1}/2}$ starting at $b_0=1/4$. For controlled mating use $b_n=b_{n-1}/2$.

## Solution

With random mating, Equation (9) is
$$b_n=\frac{b_{n-1}}{1+\frac{1}{2}b_{n-1}}, \qquad b_0=.25.$$
Taking reciprocals, $\frac{1}{b_n}=\frac{1}{b_{n-1}}+\frac{1}{2}$, so $\frac{1}{b_n}=4+\frac{n}{2}$ and
$$b_n=\frac{2}{8+n}.$$
Setting $b_n=.10$ gives $8+n=20$, that is $n=12$: after 12 generations the fraction of carriers is 10%.

With controlled mating, Equation (8) is $b_n=b_{n-1}/2$, so after 12 generations
$$b_{12}=\frac{.25}{2^{12}}=\frac{1}{4\cdot 4096}\approx .000061,$$
that is about .006% of the population.

## Rubric Notes

Official answer key: 12 generations, with .006% of carriers left under controlled mating.
