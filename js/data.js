/*
   Shared data and React helpers.
   Edit services, prices, or time slots here.
*/

const { useState } = React;

const services = [
    {
        name: 'Classic Manicure',
        price: 150,
        duration: '30 min',
        note: 'Cuticle care, nail shaping, and your choice of polish.',
    },
    {
        name: 'Gel Polish',
        price: 350,
        duration: '45 min',
        note: 'Chip-free gel finish that lasts up to three weeks.',
    },
    {
        name: 'Nail Extensions',
        price: 800,
        duration: '1.5 hrs',
        note: 'Acrylic or gel tips, shaped and finished to your liking.',
    },
    {
        name: 'Nail Art',
        price: 500,
        duration: '1 hr',
        note: 'Hand-painted designs, decals, or whatever you have in mind.',
    },
];

const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];
