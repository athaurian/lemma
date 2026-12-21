---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
references:
  - kind: example
    label: "Example 4"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 694
    excerpt: |
      Because few women over 50 years of age bear children, we restrict ourselves to the portion of the female population between 0 and 50 years of age. The data are for 5-year age classes, so there are a total of 10 age classes.

      | Age Interval | $a_i$ | $b_i$ |
      | --- | --- | --- |
      | [0, 5) | 0.00000 | 0.99651 |
      | [5, 10) | 0.00024 | 0.99820 |
      | [10, 15) | 0.05861 | 0.99802 |
      | [15, 20) | 0.28608 | 0.99729 |
      | [20, 25) | 0.44791 | 0.99694 |
      | [25, 30) | 0.36399 | 0.99621 |
      | [30, 35) | 0.22259 | 0.99460 |
      | [35, 40) | 0.10457 | 0.99184 |
      | [40, 45) | 0.02826 | 0.98700 |
      | [45, 50) | 0.00240 | - |
has_diagram: false
---

## Problem

(For readers with a hand calculator) Calculate the net reproduction rate of the Canadian female population in Example 4.

## Hint

Multiply along the survival chain: $R=a_1+a_2b_1+a_3b_1b_2+\cdots+a_{10}b_1b_2\cdots b_9$.

## Solution

Using the data of Example 4 and writing $P_k=b_1b_2\cdots b_k$ for the probability of surviving to class $k+1$:

- $a_1=0.00000$
- $a_2b_1=0.00024(0.99651)\approx 0.000239$
- $a_3b_1b_2=0.05861(0.99651)(0.99820)\approx 0.058300$
- $a_4b_1b_2b_3=0.28608(0.994716)\approx 0.284568$
- $a_5P_4=0.44791(0.994716)(0.99729)\approx 0.444354$
- $a_6P_5=0.36399(0.991928)\approx 0.361052$
- $a_7P_6=0.22259(0.988168)\approx 0.219954$
- $a_8P_7=0.10457(0.982832)\approx 0.102773$
- $a_9P_8=0.02826(0.974811)\approx 0.027548$
- $a_{10}P_9=0.00240(0.962139)\approx 0.002309$

Adding these gives
$$R\approx 1.49611.$$
Since $R>1$, the population would eventually increase, consistent with $\lambda_1=1.07622>1$.

## Rubric Notes

Official answer key: 1.49611
