---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q142.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Source figure is handled by the parent."
---

## Problem

32. (a) Find the cosine of the angle between the vectors $p$ and $q$ in Exercise 31.

(b) Find the distance between the vectors $p$ and $q$ in Exercise 31.

## Hint

Use $\cos\theta = \langle p, q\rangle/(\|p\|\,\|q\|)$ and $d(p, q) = \|p - q\| = \sqrt{\langle p - q, p - q\rangle}$ with the values from Exercise 31.

## Solution

From Exercise 31 we have $\langle p, q\rangle = \frac{1}{4}$. The norms are $\|p\| = \frac{1}{\sqrt{3}}$ and $\|q\| = \frac{1}{\sqrt{5}}$.

(a)
$$\cos\theta = \frac{\langle p, q\rangle}{\|p\|\,\|q\|} = \frac{1/4}{(1/\sqrt{3})(1/\sqrt{5})} = \frac{\sqrt{15}}{4}.$$

(b)
$$\|p - q\|^2 = \int_{0}^{1} (x - x^2)^2\,dx = \int_{0}^{1} (x^2 - 2x^3 + x^4)\,dx = \frac{1}{3} - \frac{1}{2} + \frac{1}{5} = \frac{1}{30},$$
so the distance is
$$\|p - q\| = \frac{1}{\sqrt{30}} = \frac{\sqrt{30}}{30}.$$
