---
id: "calc1-notes-varberg-calculus-c0431-q088"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 88
question_label: "Problem Set 8.2 #46"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 440)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Let $c_1,c_2,\dots,c_n$ be positive constants with $\sum_{i=1}^n c_i = 1$, and let $x_1,x_2,\dots,x_n$ be positive numbers. Take natural logarithms and then use l'Hôpital's Rule to show that

$$\lim_{t\to 0^+}\left(\sum_{i=1}^n c_i x_i^t\right)^{1/t}=x_1^{c_1}x_2^{c_2}\cdots x_n^{c_n}=\prod_{i=1}^n x_i^{c_i}.$$

Here $\prod$ means product; that is, $\prod_{i=1}^n a_i$ means $a_1\cdot a_2\cdots a_n$. In particular, if $a$, $b$, $x$, and $y$ are positive and $a+b=1$, then

$$\lim_{t\to 0^+}\left(ax^t+by^t\right)^{1/t}=x^ay^b.$$

## Hint

Let $L(t)=\ln\left(\sum c_ix_i^t\right)$ and compute $\lim_{t\to0^+}L(t)/t$ with l'Hôpital's Rule.

## Solution

Let $S(t)=\sum_{i=1}^n c_ix_i^t$ and $y(t)=S(t)^{1/t}$. Then

$$\ln y(t)=\frac{\ln S(t)}{t}=\frac{\ln\left(\sum c_ix_i^t\right)}{t}.$$

As $t\to 0^+$, $S(t)\to\sum c_i = 1$, so $\ln S(t)\to 0$ and the quotient is a $0/0$ form. By l'Hôpital's Rule,

$$\lim_{t\to0^+}\ln y(t)=\lim_{t\to0^+}\frac{S'(t)}{S(t)}=\frac{\sum c_ix_i^t\ln x_i}{\sum c_ix_i^t}\Bigg|_{t=0}=\sum_{i=1}^n c_i\ln x_i=\ln\left(\prod_{i=1}^n x_i^{c_i}\right).$$

(We used $S(0)=\sum c_i=1$.) Exponentialing gives

$$\lim_{t\to0^+}\left(\sum_{i=1}^n c_ix_i^t\right)^{1/t}=\boxed{\prod_{i=1}^n x_i^{c_i}}.$$

With $n=2$, $c_1=a$, $c_2=b$, $x_1=x$, $x_2=y$ we get $\lim_{t\to0^+}(ax^t+by^t)^{1/t}=x^ay^b$.
