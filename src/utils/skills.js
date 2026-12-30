// Eén lijst met alle skills, gebruikt door de homepage (per groep) en de
// projectpagina's (via de "key" in de tech-array van projects.js).

import html from "@/assets/Homepage/HTML5-s.svg";
import css from "@/assets/Homepage/CSS3.svg";
import javascript from "@/assets/Homepage/Javascript.svg";
import vue from "@/assets/Homepage/Vue.svg";
import pinia from "@/assets/Homepage/Pinia.svg";
import d3 from "@/assets/Homepage/D3.svg";
import chartjs from "@/assets/Homepage/Chartjs.svg";
import nodejs from "@/assets/Homepage/Nodejs.svg";
import express from "@/assets/Homepage/Express.svg";
import php from "@/assets/Homepage/PHP.svg";
import laravel from "@/assets/Homepage/Laravel.svg";
import craftcms from "@/assets/Homepage/CraftCMS.svg";
import sqlite from "@/assets/Homepage/SQLite.svg";
import jwt from "@/assets/Homepage/JWT.svg";
import figma from "@/assets/Homepage/Figma.svg";
import illustrator from "@/assets/Homepage/Illustrator.svg";
import photoshop from "@/assets/Homepage/Photoshop.svg";
import aftereffects from "@/assets/Homepage/AfterEffects.svg";
import blender from "@/assets/Homepage/Blender.svg";
import vscode from "@/assets/Homepage/VSCode.svg";
import npm from "@/assets/Homepage/NPM.svg";
import vite from "@/assets/Homepage/Vite.svg";
import docker from "@/assets/Homepage/Docker.svg";
import ubuntu from "@/assets/Homepage/Ubuntu.svg";
import wsl from "@/assets/Homepage/WSL.webp";

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { key: "html", name: "HTML", image: html },
      { key: "css", name: "CSS", image: css },
      { key: "javascript", name: "JavaScript", image: javascript },
      { key: "vue", name: "VueJs", image: vue },
      { key: "pinia", name: "Pinia", image: pinia },
      { key: "d3", name: "D3.js", image: d3 },
      { key: "chartjs", name: "Chart.js", image: chartjs },
    ],
  },
  {
    title: "Backend & CMS",
    skills: [
      { key: "nodejs", name: "NodeJs", image: nodejs },
      { key: "express", name: "Express", image: express },
      { key: "php", name: "PHP", image: php },
      { key: "laravel", name: "Laravel", image: laravel },
      { key: "craftcms", name: "Craft CMS", image: craftcms },
      { key: "database", name: "SQLite", projectLabel: "SQLite / Turso", image: sqlite },
      { key: "jwt", name: "JWT", image: jwt },
    ],
  },
  {
    title: "Design & motion",
    skills: [
      { key: "figma", name: "Figma", image: figma },
      { key: "illustrator", name: "Illustrator", image: illustrator },
      { key: "photoshop", name: "PhotoShop", image: photoshop },
      { key: "aftereffects", name: "After Effects", image: aftereffects },
      { key: "blender", name: "Blender", image: blender },
    ],
  },
  {
    title: "Tools",
    skills: [
      { key: "vscode", name: "VSCode", image: vscode },
      { key: "npm", name: "NPM", image: npm },
      { key: "vite", name: "Vite", image: vite },
      { key: "docker", name: "Docker", image: docker },
      { key: "ubuntu", name: "Ubuntu", image: ubuntu },
      { key: "wsl", name: "WSL", image: wsl },
    ],
  },
];

export const skillsByKey = Object.fromEntries(
  skillGroups.flatMap((group) => group.skills).map((skill) => [skill.key, skill]),
);
