const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

// GET all courses
router.get('/', async (req, res) => {
	const courses = await Course.find();
	if (!courses) return res.status(500).json({ message: 'Error fetching courses' });
	res.json(courses);
});

// GET course by ID
router.get('/:id', async (req, res) => {
	const course = await Course.findById(req.params.id);
	if (!course) return res.status(404).json({ message: 'Course not found' });
	res.json(course);
});

// POST create new course
router.post('/', async (req, res) => {
	const { title, description } = req.body;
	if (!title || !description) return res.status(400).json({ message: 'Title and description are required' });
	const newCourse = new Course({
		title,
		description,
	});
	const savedCourse = await newCourse.save();
	if (!savedCourse) return res.status(500).json({ message: 'Error creating course' });
	res.status(201).json(savedCourse);
});

// PUT update course
router.put('/:id', async (req, res) => {
	const course = await Course.findById(req.params.id);
	if (!course) return res.status(404).json({ message: 'Course not found' });
	const { title, description } = req.body;
	if (title) course.title = title;
	if (description) course.description = description;
	const updatedCourse = await course.save();
	if (!updatedCourse) return res.status(500).json({ message: 'Error updating course' });
	res.json(updatedCourse);
});

module.exports = router;
