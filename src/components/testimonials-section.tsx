
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Star, Send } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { portfolioData } from "@/lib/data";
import { insertTestimonialSchema, type InsertTestimonial, type Testimonial } from "@/shared/schema";
import { apiRequest } from "@/lib/queryClient";

function TestimonialForm({ onClose }: { onClose: () => void }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertTestimonial>({
    resolver: zodResolver(insertTestimonialSchema),
    defaultValues: {
      name: "",
      position: "Client", // Default position
      company: "N/A", // Default company
      content: "",
      rating: 5,
    },
  });

  const createTestimonial = useMutation({
    mutationFn: async (data: InsertTestimonial) => {
      const response = await apiRequest("POST", "/api/testimonials", data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Thank you!", description: "Your feedback has been submitted successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials/all"] });
      onClose();
    },
    onError: () => {
        toast({ title: "Error", description: "Failed to submit feedback.", variant: "destructive" });
    }
  });

  const onSubmit = (data: InsertTestimonial) => {
    createTestimonial.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Feedback *</FormLabel>
              <FormControl>
                <Textarea placeholder="Share your experience..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rating</FormLabel>
                <FormControl>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-6 w-6 cursor-pointer transition-colors ${
                          field.value && field.value >= star
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }`}
                        onClick={() => field.onChange(star)}
                      />
                    ))}
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

        <div className="flex gap-2 pt-4">
          <Button type="submit" disabled={createTestimonial.isPending}>
            <Send className="mr-2 h-4 w-4" />
            {createTestimonial.isPending ? "Submitting..." : "Submit Feedback"}
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}

export function TestimonialsSection() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { data: testimonials = [], isLoading } = useQuery<Testimonial[]>({
      queryKey: ["/api/testimonials/all"],
      queryFn: () => apiRequest("GET", "/api/testimonials/all").then(r => r.json()),
      initialData: portfolioData.testimonials,
    });


  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">What People Say</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Testimonials from clients and colleagues I've had the pleasure to work with.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            [...Array(3)].map((_, i) => (
                <Card key={i} className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg animate-pulse">
                    <CardContent className="p-0 space-y-4">
                        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/3"></div>
                        <div className="h-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
                        <div className="flex items-center">
                            <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-700 mr-4"></div>
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-24"></div>
                                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-32"></div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))
          ) : testimonials.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Be the first to leave a testimonial!
              </p>
            </div>
          ) : (
            testimonials.map(testimonial => (
              <Card 
                key={testimonial.id}
                data-testid={`testimonial-${testimonial.id}`}
                className="testimonial-card bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    {testimonial.imageUrl ? (
                      <img 
                        src={testimonial.imageUrl} 
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <div className="text-center mt-12">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                    <Button size="lg">
                        <Star className="mr-2 h-4 w-4" />
                        Rate Us
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Leave a Review</DialogTitle>
                        <DialogDescription>
                            Share your experience with us. Your feedback helps us improve.
                        </DialogDescription>
                    </DialogHeader>
                    <TestimonialForm onClose={() => setDialogOpen(false)} />
                </DialogContent>
            </Dialog>
        </div>
      </div>
    </section>
  );
}
