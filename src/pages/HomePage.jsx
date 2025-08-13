import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Building, Users, AlertCircle, CheckCircle2, Mail, Phone } from 'lucide-react';

// Mock data
const mockData = {
    metrics: {
        pendingInquiries: 8,
        pendingOffers: 5,
        upcomingEvents: 12,
        nextBlackoutDate: { start: '2025-09-15', end: '2025-09-18' }
    },
    pendingInquiries: [
        {
            id: 1,
            company: 'Tech Solutions Inc.',
            eventType: 'Corporate Conference',
            requestedDates: '2025-09-25 - 2025-09-27',
            attendees: 150,
            contactName: 'Sarah Johnson',
            priority: 'high'
        },
        {
            id: 2,
            company: 'Marketing Pros LLC',
            eventType: 'Product Launch',
            requestedDates: '2025-10-05 - 2025-10-06',
            attendees: 80,
            contactName: 'Mike Chen',
            priority: 'medium'
        },
        {
            id: 3,
            company: 'Innovation Hub',
            eventType: 'Workshop Series',
            requestedDates: '2025-10-15 - 2025-10-17',
            attendees: 200,
            contactName: 'Emily Rodriguez',
            priority: 'low'
        },
        {
            id: 4,
            company: 'Global Enterprises',
            eventType: 'Annual Meeting',
            requestedDates: '2025-11-02 - 2025-11-04',
            attendees: 300,
            contactName: 'David Park',
            priority: 'high'
        }
    ],
    pendingOffers: [
        {
            id: 1,
            eventName: 'Design Summit 2025',
            proposedDates: '2025-09-20 - 2025-09-21',
            clientInfo: 'Creative Studios Ltd.',
            offerAmount: '$15,000',
            status: 'awaiting_response'
        },
        {
            id: 2,
            eventName: 'Healthcare Innovation Forum',
            proposedDates: '2025-10-08 - 2025-10-10',
            clientInfo: 'MedTech Alliance',
            offerAmount: '$25,000',
            status: 'under_review'
        },
        {
            id: 3,
            eventName: 'Startup Pitch Competition',
            proposedDates: '2025-10-22 - 2025-10-23',
            clientInfo: 'Venture Capital Group',
            offerAmount: '$12,000',
            status: 'negotiating'
        }
    ],
    acceptedEvents: [
        {
            id: 1,
            eventName: 'Tech Leadership Summit',
            dates: '2025-08-28 - 2025-08-30',
            times: '9:00 AM - 6:00 PM',
            location: 'Grand Convention Center, Hall A',
            client: 'TechCorp Industries',
            attendees: 250,
            status: 'confirmed'
        },
        {
            id: 2,
            eventName: 'Digital Marketing Expo',
            dates: '2025-09-05 - 2025-09-06',
            times: '10:00 AM - 5:00 PM',
            location: 'Metropolitan Event Space',
            client: 'Digital Agency Pro',
            attendees: 180,
            status: 'setup_pending'
        },
        {
            id: 3,
            eventName: 'AI & Machine Learning Conference',
            dates: '2025-09-12 - 2025-09-14',
            times: '8:30 AM - 7:00 PM',
            location: 'Innovation Center, Main Auditorium',
            client: 'AI Research Institute',
            attendees: 400,
            status: 'confirmed'
        },
        {
            id: 4,
            eventName: 'Sustainable Business Forum',
            dates: '2025-09-18 - 2025-09-19',
            times: '9:00 AM - 4:00 PM',
            location: 'Eco Convention Hall',
            client: 'Green Business Alliance',
            attendees: 120,
            status: 'final_prep'
        }
    ]
};

const HomePage = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState(mockData);

    useEffect(() => {
        // Simulate loading
        setTimeout(() => setIsLoading(false), 1000);
    }, []);

    const formatBlackoutDate = (blackoutDate) => {
        if (!blackoutDate) return 'No blackout dates in next 30 days';
        const startDate = new Date(blackoutDate.start).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
        const endDate = new Date(blackoutDate.end).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
        return `${startDate} - ${endDate}`;
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'destructive';
            case 'medium': return 'default';
            case 'low': return 'secondary';
            default: return 'default';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'default';
            case 'setup_pending': return 'secondary';
            case 'final_prep': return 'outline';
            default: return 'default';
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {[1, 2, 3, 4].map((i) => (
                            <Card key={i} className="animate-pulse">
                                <CardContent className="p-6">
                                    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                                    <div className="h-8 bg-gray-300 rounded w-1/2"></div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
                    <p className="text-gray-600">Welcome back! Here's what's happening with your events.</p>
                </div>

                {/* Top Dashboard Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <Mail className="h-6 w-6 text-blue-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Pending Inquiries</p>
                                    <p className="text-2xl font-bold text-gray-900">{data.metrics.pendingInquiries}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="p-2 bg-yellow-100 rounded-lg">
                                    <Clock className="h-6 w-6 text-yellow-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Pending Offers</p>
                                    <p className="text-2xl font-bold text-gray-900">{data.metrics.pendingOffers}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="p-2 bg-green-100 rounded-lg">
                                    <Calendar className="h-6 w-6 text-green-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                                    <p className="text-2xl font-bold text-gray-900">{data.metrics.upcomingEvents}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="p-2 bg-red-100 rounded-lg">
                                    <AlertCircle className="h-6 w-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Next Blackout Date</p>
                                    <p className="text-sm font-bold text-gray-900">
                                        {formatBlackoutDate(data.metrics.nextBlackoutDate)}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Pending Items Section */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Pending Items</h2>

                    {/* Pending Inquiries */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Pending Inquiries</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {data.pendingInquiries.map((inquiry) => (
                                <Card key={inquiry.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                    <CardHeader className="pb-3">
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-lg">{inquiry.company}</CardTitle>
                                            <Badge variant={getPriorityColor(inquiry.priority)}>
                                                {inquiry.priority}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Building className="h-4 w-4 mr-2" />
                                                {inquiry.eventType}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Calendar className="h-4 w-4 mr-2" />
                                                {inquiry.requestedDates}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Users className="h-4 w-4 mr-2" />
                                                {inquiry.attendees} attendees
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Phone className="h-4 w-4 mr-2" />
                                                {inquiry.contactName}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 mt-4">
                                            <Button size="sm" className="flex-1">Review</Button>
                                            <Button size="sm" variant="outline" className="flex-1">Contact</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Pending Offers */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Pending Offers</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {data.pendingOffers.map((offer) => (
                                <Card key={offer.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-lg">{offer.eventName}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Calendar className="h-4 w-4 mr-2" />
                                                {offer.proposedDates}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Building className="h-4 w-4 mr-2" />
                                                {offer.clientInfo}
                                            </div>
                                            <div className="text-lg font-semibold text-green-600">
                                                {offer.offerAmount}
                                            </div>
                                            <Badge variant="outline" className="text-xs">
                                                {offer.status.replace('_', ' ')}
                                            </Badge>
                                        </div>
                                        <div className="flex gap-2 mt-4">
                                            <Button size="sm" className="flex-1">Respond</Button>
                                            <Button size="sm" variant="outline" className="flex-1">Details</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Accepted Events Section */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Accepted Events (Next 30 Days)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {data.acceptedEvents.map((event) => (
                            <Card key={event.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-lg">{event.eventName}</CardTitle>
                                        <Badge variant={getStatusColor(event.status)}>
                                            <CheckCircle2 className="h-3 w-3 mr-1" />
                                            {event.status.replace('_', ' ')}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="h-4 w-4 mr-2" />
                                            {event.dates}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Clock className="h-4 w-4 mr-2" />
                                            {event.times}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <MapPin className="h-4 w-4 mr-2" />
                                            {event.location}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Building className="h-4 w-4 mr-2" />
                                            {event.client}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Users className="h-4 w-4 mr-2" />
                                            {event.attendees} attendees
                                        </div>
                                    </div>
                                    <Button size="sm" className="w-full mt-4" variant="outline">
                                        View Details
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;