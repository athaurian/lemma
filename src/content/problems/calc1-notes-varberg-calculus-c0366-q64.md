---
id: "calc1-notes-varberg-calculus-c0366-q64"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 26
question_label: "6.7 Exercise 26"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q64.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The daily summer air quality index (AQI) in St. Louis is a random variable whose PDF is $f(x) = kx^2(180-x)$, $0 \le x \le 180$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) A day is an "orange alert" day if the AQI is between 100 and 150. What is the probability that a summer day is an orange alert day?

(c) Find the expected value of the summer AQI.

## Hint

$\int_0^{180} x^2(180-x)dx = 180^4/12$, so $k = 12/180^4 = 1/87480000$.

## Solution

(a)
$$\int_0^{180} x^2(180-x)\,dx = 180\cdot\frac{180^3}{3} - \frac{180^4}{4} = 180^4\left(\frac{1}{3}-\frac{1}{4}\right) = \frac{180^4}{12},$$
so $k = \frac{12}{180^4} = \boxed{\frac{1}{87480000}}$.

(b)
$$P(100 \le X \le 150) = k\int_{100}^{150} x^2(180-x)\,dx = k\left[60x^3 - \frac{x^4}{4}\right]_{100}^{150} = \boxed{\frac{16375}{34992}} \approx 0.468.$$

(c)
$$E(X) = k\int_0^{180} x^3(180-x)\,dx = k\cdot\frac{180^5}{20} = \frac{12}{180^4}\cdot\frac{180^5}{20} = \boxed{108}.$$
So the mean AQI is 108.
