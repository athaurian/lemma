---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 15
question_label: "T5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T5. (a) Show that making the substitution $Y = \ln y$ in the equation $y = ae^{bx}$ produces the equation $Y = bx + \ln a$ whose graph in the $xY$-plane is a line of slope $b$ and $Y$-intercept $\ln a$.

(b) Part (a) suggests that a curve of the form $y = ae^{bx}$ can be fitted to $n$ data points $(x_i, y_i)$ by letting $Y_i = \ln y_i$, then fitting a straight line to the transformed data points $(x_i, Y_i)$ by least squares to find $b$ and $\ln a$, and then computing $a$ from $\ln a$. Use this method to fit an exponential model to the following data, and graph the curve and data in the same coordinate system.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 3.9 | 5.3 | 7.2 | 9.6 | 12 | 17 | 23 | 31 |

## Hint

Take logarithms to linearize, fit $Y = \ln a + bx$, then exponentiate the intercept.

## Solution

(a) Taking natural logarithms of $y = ae^{bx}$ gives
$$Y = \ln y = \ln a + bx,$$
which is a line in the $xY$-plane with slope $b$ and $Y$-intercept $\ln a$.

(b) The transformed data are $(0, \ln 3.9), \dots, (7, \ln 31)$. The least squares line is
$$Y \approx 1.3669 + 0.29346x,$$
so $\ln a \approx 1.3669$ and $a \approx e^{1.3669} \approx 3.923$, while $b \approx 0.2935$. The exponential model is
$$y \approx 3.923\,e^{0.2935x}.$$
The data grow faster than linearly and the exponential curve follows that growth.
