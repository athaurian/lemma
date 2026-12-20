---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

T1. The following table shows the lifting force on an aircraft wing measured in a wind tunnel at various wind velocities. Model the data with an interpolating polynomial of degree 5, and use that polynomial to estimate the lifting force at $2000$ ft/s.

| Velocity ($100$ ft/s) | 1 | 2 | 4 | 8 | 16 | 32 |
| --- | --- | --- | --- | --- | --- | --- |
| Lifting Force ($100$ lb) | 0 | 3.12 | 15.86 | 33.7 | 81.5 | 123.0 |

## Hint

Six data points determine a unique polynomial of degree at most five. Write $p(v)$ with undetermined coefficients and solve the six interpolation equations.

## Solution

Let $p(v) = a_0 + a_1v + a_2v^2 + a_3v^3 + a_4v^4 + a_5v^5$ satisfy $p(v_i) = F_i$ for the six data points. Solving the six linear equations gives

$$p(v) \approx 2.1948 - 5.8672v + 4.2414v^2 - 0.60066v^3 + 0.032309v^4 - 0.00054332v^5.$$

At $2000$ ft/s we have $v = 20$, and

$$p(20) \approx 206.95.$$

Since the force is measured in units of $100$ lb, the estimated lifting force is about

$$206.95 \times 100 \approx 2.07 \times 10^4 \text{ lb}.$$

The value is an interpolation at $v = 20$, but the degree-5 polynomial oscillates strongly, so the estimate is much larger than the measured force at $v = 32$.
