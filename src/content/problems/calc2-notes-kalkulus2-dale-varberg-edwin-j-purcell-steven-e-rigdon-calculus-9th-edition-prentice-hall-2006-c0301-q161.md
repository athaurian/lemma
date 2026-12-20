---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q161.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

The daily summer air quality index (AQI) in St. Louis is a random variable whose PDF is $f(x) = kx^2(180 - x)$, $0 \le x \le 180$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) A day is an "orange alert" day if the AQI is between 100 and 150. What is the probability that a summer day is an orange alert day?

(c) Find the expected value of the summer AQI.

## Hint

Normalize with $\int_0^{180} x^2(180 - x)\,dx = 180^4/12$, then integrate over $[100, 150]$ with that $k$ for (b) and integrate $x f(x)$ for (c).

## Solution

(a) 
$$\int_0^{180} x^2(180 - x)\,dx = \int_0^{180} (180x^2 - x^3)\,dx = \left[60x^3 - \frac{x^4}{4}\right]_0^{180} = 180^4\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{180^4}{12}.$$
So $k = \frac{12}{180^4} = \frac{12}{1049760000} = \frac{1}{87480000}$.

(b) The antiderivative of $x^2(180 - x)$ is $60x^3 - \frac{x^4}{4}$, so
$$P(100 \le X \le 150) = k\left[\left(60\cdot150^3 - \frac{150^4}{4}\right) - \left(60\cdot100^3 - \frac{100^4}{4}\right)\right]$$
$$= k\left[(202500000 - 126562500) - (60000000 - 25000000)\right] = k(40937500) = \frac{40937500}{87480000} = \frac{16375}{34992} \approx 0.4680.$$

(c) 
$$E(X) = k\int_0^{180} (180x^3 - x^4)\,dx = k\left[45x^4 - \frac{x^5}{5}\right]_0^{180} = k\cdot180^5\left(\frac{1}{4} - \frac{1}{5}\right) = \frac{12}{180^4}\cdot\frac{180^5}{20} = 108.$$

$$\boxed{(a)\ k = \frac{1}{87480000} \qquad (b)\ \frac{16375}{34992} \approx 0.4680 \qquad (c)\ 108}$$
