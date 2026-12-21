---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 12
question_label: "T3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q66.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 697 / book p. 683)"
rubric_files: []
---

## Problem

Suppose that a population of mice has a Leslie matrix $L$ over a 1-month period and an initial age distribution vector $\mathbf{x}^{(0)}$ given by
$$L=\begin{bmatrix} 0 & 0 & 1/2 & 4/5 & 3/10 & 0 \\ 4/5 & 0 & 0 & 0 & 0 & 0 \\ 0 & 9/10 & 0 & 0 & 0 & 0 \\ 0 & 0 & 9/10 & 0 & 0 & 0 \\ 0 & 0 & 0 & 4/5 & 0 & 0 \\ 0 & 0 & 0 & 0 & 3/10 & 0 \end{bmatrix} \quad\text{and}\quad \mathbf{x}^{(0)}=\begin{bmatrix} 50 \\ 40 \\ 30 \\ 20 \\ 10 \\ 5 \end{bmatrix}.$$

(a) Compute the net reproduction rate of the population.

(b) Compute the age distribution vector after 100 months and 101 months, and show that the vector after 101 weeks is approximately a scalar multiple of the vector after 100 months.

(c) Compute the dominant eigenvalue of $L$ and its corresponding eigenvector. How are they related to your results in part (b)?

(d) Suppose you wish to control the mouse population by feeding it a substance that decreases its age-specific birthrates (the entries in the first row of $L$) by a constant fraction. What range of fractions would cause the population eventually to decrease?

## Hint

Use $R=a_1+a_2b_1+\cdots+a_6b_1\cdots b_5$ for (a), and note that $\mathbf{x}^{(k)}\simeq c\lambda_1^{k}\mathbf{x}_1$ for large $k$.

## Solution

(a) The first row is $(0,0,1/2,4/5,3/10,0)$ and the survival fractions are $b_1=4/5$, $b_2=9/10$, $b_3=9/10$, $b_4=4/5$, $b_5=3/10$. Hence
$$R=a_3b_1b_2+a_4b_1b_2b_3+a_5b_1b_2b_3b_4=\frac{1}{2}\cdot\frac{4}{5}\cdot\frac{9}{10}+\frac{4}{5}\cdot\frac{4}{5}\cdot\frac{9}{10}\cdot\frac{9}{10}+\frac{3}{10}\cdot\frac{4}{5}\cdot\frac{9}{10}\cdot\frac{9}{10}\cdot\frac{4}{5}=\frac{3231}{3125}=1.03392.$$

(b) Computing $L^{100}\mathbf{x}^{(0)}$ and $L^{101}\mathbf{x}^{(0)}$ exactly:
$$\mathbf{x}^{(100)}\approx\begin{bmatrix} 105.385 \\ 83.571 \\ 74.557 \\ 66.515 \\ 52.747 \\ 15.686 \end{bmatrix}, \qquad \mathbf{x}^{(101)}\approx\begin{bmatrix} 106.314 \\ 84.308 \\ 75.214 \\ 67.101 \\ 53.212 \\ 15.824 \end{bmatrix}.$$
The ratio of corresponding entries is about $1.0088$ in each class, so $\mathbf{x}^{(101)}\approx\lambda_1\mathbf{x}^{(100)}$: the vector after 101 months is approximately a scalar multiple of the vector after 100. (The exercise says "101 weeks", but the model is monthly and the computed vector is the one-month iterate.)

(c) The characteristic polynomial is
$$p(\lambda)=\lambda^{6}-\frac{9}{25}\lambda^{3}-\frac{324}{625}\lambda^{2}-\frac{486}{3125}\lambda,$$
whose dominant eigenvalue is
$$\lambda_1\approx 1.00882.$$
An eigenvector is approximately
$$\mathbf{x}_1\approx(1,\ 0.7930,\ 0.7075,\ 0.6312,\ 0.5005,\ 0.1488)^{T}.$$
This $\lambda_1$ is exactly the growth factor observed in (b), and the normalized vectors $\mathbf{x}^{(100)}$ and $\mathbf{x}^{(101)}$ are nearly proportional to $\mathbf{x}_1$, as Equation (12) predicts. Since $R=1.03392>1$ and $\lambda_1>1$, the population increases.

(d) If the first row is multiplied by $1-f$, the net reproduction rate becomes $(1-f)R$, and the population eventually decreases when $(1-f)R<1$, that is
$$f>1-\frac{1}{R}=1-\frac{3125}{3231}=\frac{106}{3231}\approx 0.0328.$$
So decreasing the birthrates by more than about $3.3\%$ (a fraction $f>106/3231$) makes the population eventually decrease.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q66.py` recomputes $R$ and the iterates. It also checks the dominant eigenvalue and eigenvector, and the threshold fraction.
