---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

5. Use the Cauchy-Schwarz inequality to show that if $a_1, a_2, \dots, a_n$ are positive real numbers, then
$$(a_1 + a_2 + \cdots + a_n)\left(\frac{1}{a_1} + \frac{1}{a_2} + \cdots + \frac{1}{a_n}\right) \ge n^2$$

## Hint

Apply Cauchy-Schwarz to $\mathbf{u} = (\sqrt{a_1}, \dots, \sqrt{a_n})$ and $\mathbf{v} = (1/\sqrt{a_1}, \dots, 1/\sqrt{a_n})$.

## Solution

Take $\mathbf{u} = (\sqrt{a_1}, \dots, \sqrt{a_n})$ and $\mathbf{v} = (1/\sqrt{a_1}, \dots, 1/\sqrt{a_n})$. Cauchy-Schwarz gives
$$|\langle \mathbf{u}, \mathbf{v}\rangle|^2 \le \|\mathbf{u}\|^2\|\mathbf{v}\|^2.$$
Here $\langle \mathbf{u}, \mathbf{v}\rangle = \sum_{i=1}^n \sqrt{a_i}\cdot\frac{1}{\sqrt{a_i}} = n$. Also $\|\mathbf{u}\|^2 = \sum a_i$ and $\|\mathbf{v}\|^2 = \sum 1/a_i$. Therefore
$$n^2 \le (a_1 + \cdots + a_n)\left(\frac{1}{a_1} + \cdots + \frac{1}{a_n}\right).$$
