---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 652 / book p. 638)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

The square in Figure 10.12.7a was expressed as the union of 4 nonoverlapping squares as in Figure 10.12.7b. Suppose that it is expressed instead as the union of 16 nonoverlapping squares. Verify that its Hausdorff dimension is still 2, as determined by Equation (2).

## Hint

With 16 nonoverlapping squares the scale factor is $1/4$. Substitute $k=16$ and $s=1/4$ into $k s^{d}=1$.

## Solution

Dividing the unit square into 16 nonoverlapping congruent squares gives copies of the square with side length $s=1/4$, and there are $k=16$ of them. Equation (2), $k s^{d}=1$, becomes
$$16\left(\frac{1}{4}\right)^{d}=1 \iff 2^{4-d}=2^{0} \iff d=4\cdot\frac{\ln 2}{\ln 4}=\frac{\ln 16}{\ln 4}=2.$$
So the Hausdorff dimension is still $2$, the dimension of the square, as it must be for any decomposition into nonoverlapping scaled copies of a set of dimension $2$.

## Rubric Notes

Official answer key: $d_H(S)=\ln(16)/\ln(4)=2$.
