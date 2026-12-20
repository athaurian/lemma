---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q064"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 64
question_label: "12.6 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

28. Let $z=f(x,y)$, where $x=r\cos\theta$ and $y=r\sin\theta$. Show that
$$\left(\frac{\partial z}{\partial x}\right)^{2}+\left(\frac{\partial z}{\partial y}\right)^{2}=\left(\frac{\partial z}{\partial r}\right)^{2}+\frac{1}{r^{2}}\left(\frac{\partial z}{\partial\theta}\right)^{2}$$

## Hint

Compute $z_{r}$ and $z_{\theta}$ by the Chain Rule, then expand $z_{r}^{2}+\frac{1}{r^{2}}z_{\theta}^{2}$.

## Solution

By the Chain Rule,
$$\frac{\partial z}{\partial r}=\frac{\partial z}{\partial x}\cos\theta+\frac{\partial z}{\partial y}\sin\theta,$$
$$\frac{\partial z}{\partial\theta}=\frac{\partial z}{\partial x}(-r\sin\theta)+\frac{\partial z}{\partial y}(r\cos\theta).$$
Therefore
$$\left(\frac{\partial z}{\partial r}\right)^{2}+\frac{1}{r^{2}}\left(\frac{\partial z}{\partial\theta}\right)^{2}=\left(z_{x}\cos\theta+z_{y}\sin\theta\right)^{2}+\left(-z_{x}\sin\theta+z_{y}\cos\theta\right)^{2}.$$
Expanding, the cross terms cancel,
$$=z_{x}^{2}(\cos^{2}\theta+\sin^{2}\theta)+2z_{x}z_{y}(\cos\theta\sin\theta-\sin\theta\cos\theta)+z_{y}^{2}(\sin^{2}\theta+\cos^{2}\theta),$$
so
$$=z_{x}^{2}+z_{y}^{2}.$$