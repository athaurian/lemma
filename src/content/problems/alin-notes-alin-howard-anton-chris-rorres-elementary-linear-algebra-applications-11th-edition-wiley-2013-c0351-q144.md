---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q144.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

34. (a) Find the cosine of the angle between the vectors $p$ and $q$ in Exercise 33.

(b) Find the distance between the vectors $p$ and $q$ in Exercise 33.

## Hint

Use the values from Exercise 33. Since $p$ and $q$ are orthogonal, the cosine is zero and Pythagoras gives the distance.

## Solution

From Exercise 33 we have $\langle p, q\rangle = 0$. The norms are $\|p\| = \frac{4}{\sqrt{15}}$ and $\|q\| = \sqrt{\frac{8}{3}}$.

(a)
$$\cos\theta = \frac{\langle p, q\rangle}{\|p\|\,\|q\|} = 0.$$

(b) Since $p$ and $q$ are orthogonal,
$$\|p - q\|^2 = \|p\|^2 + \|q\|^2 = \frac{16}{15} + \frac{8}{3} = \frac{16}{15} + \frac{40}{15} = \frac{56}{15},$$
so the distance is $\|p - q\| = \sqrt{\frac{56}{15}} = \frac{2\sqrt{210}}{15}$.
