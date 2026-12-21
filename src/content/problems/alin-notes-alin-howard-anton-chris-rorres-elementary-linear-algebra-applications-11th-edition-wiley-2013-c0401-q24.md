---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 16
question_label: "T6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T6. (a) Show that making the substitutions
$$X = \ln x \quad \text{and} \quad Y = \ln y$$
in the equation $y = ax^b$ produces the equation $Y = bX + \ln a$ whose graph in the $XY$-plane is a line of slope $b$ and $Y$-intercept $\ln a$.

(b) Part (a) suggests that a curve of the form $y = ax^b$ can be fitted to $n$ data points $(x_i, y_i)$ by letting $X_i = \ln x_i$ and $Y_i = \ln y_i$, then fitting a straight line to the transformed data points $(X_i, Y_i)$ by least squares to find $b$ and $\ln a$, and then computing $a$ from $\ln a$. Use this method to fit a power function model to the following data, and graph the curve and data in the same coordinate system.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 1.75 | 1.91 | 2.03 | 2.13 | 2.22 | 2.30 | 2.37 | 2.43 |

## Hint

Take logarithms of both variables to linearize, fit $Y = \ln a + bX$, then exponentiate the intercept.

## Solution

(a) Taking natural logarithms of $y = ax^b$ gives
$$Y = \ln y = \ln a + b\ln x = \ln a + bX,$$
a line in the $XY$-plane with slope $b$ and $Y$-intercept $\ln a$.

(b) Fitting $Y$ against $X = \ln x$ for the eight data points gives
$$Y \approx 0.40637 + 0.21880X,$$
so $\ln a \approx 0.40637$, $a \approx e^{0.40637} \approx 1.501$, and $b \approx 0.2188$. Hence
$$y \approx 1.501\,x^{0.2188}.$$
The data increase slowly and flatten out, which matches a power function with a small positive exponent.
