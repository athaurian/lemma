---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 17
question_label: "T7"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T7. (a) Show that making the substitution $X = \ln x$ in the equation $y = a + b\ln x$ produces the equation $y = a + bX$ whose graph in the $Xy$-plane is a line of slope $b$ and $y$-intercept $a$.

(b) Part (a) suggests that a curve of the form $y = a + b\ln x$ can be fitted to $n$ data points $(x_i, y_i)$ by letting $X_i = \ln x_i$ and then fitting a straight line to the transformed data points $(X_i, y_i)$ by least squares to find $b$ and $a$. Use this method to fit a logarithmic model to the following data, and graph the curve and data in the same coordinate system.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 4.07 | 5.30 | 6.21 | 6.79 | 7.32 | 7.91 | 8.23 | 8.51 |

## Hint

Replace $x$ by $X = \ln x$ and fit a line in $X$.

## Solution

(a) With $X = \ln x$ the equation becomes $y = a + bX$, a line in the $Xy$-plane with slope $b$ and $y$-intercept $a$.

(b) Fitting $y$ against $X = \ln x$ gives
$$y \approx 2.0289 + 2.9768X,$$
so the logarithmic model is
$$y \approx 2.0289 + 2.9768\ln x.$$
The fitted curve rises quickly at first and then more slowly, in agreement with the data.
