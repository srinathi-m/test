module.exports = {
  docs: [
    {
      type: 'doc',
      id: 'introduction',
      label: 'Introduction',
    },
    {
      type: 'category',
      label: 'User Management',
      items: [
        'user-management/user-management',
        'user-management/employee',
        'user-management/customer',
      ],
    },
    {
      type: 'category',
      label: 'Ticket Management',
      items: [
        'ticket-management/ticket-management',
        'ticket-management/tickets',
        'ticket-management/dashboard',
      ],
    },
    {
      type: 'doc',
      label: 'Additional Features',
      id: 'additional-features',
    },
    // {
    //   type: 'category',
    //   label: 'Ticketing System',
    //   items: ['ticket-flow'],
    // },
  ],
};
