# import json
# from unittest.mock import patch, MagicMock
# from django.test import TestCase, Client
# from django.urls import reverse
# from django.conf import settings

# class WhatsappWebhookViewTest(TestCase):

#     def setUp(self):
#         self.client = Client()
#         self.webhook_url = reverse('whatsapp_webhook') # Assumindo que você tem uma URL configurada com o nome 'whatsapp_webhook'
#         self.verify_token = 'TEST_VERIFY_TOKEN'
#         # Configurar o token de verificação nas settings para o teste
#         settings.WHATSAPP_VERIFY_TOKEN = self.verify_token

#     def test_get_webhook_verification_success(self):
#         response = self.client.get(self.webhook_url, {
#             'hub.mode': 'subscribe',
#             'hub.verify_token': self.verify_token,
#             'hub.challenge': 'CHALLENGE_ACCEPTED'
#         })
#         self.assertEqual(response.status_code, 200)
#         self.assertEqual(response.content.decode(), 'CHALLENGE_ACCEPTED')

#     def test_get_webhook_verification_invalid_token(self):
#         response = self.client.get(self.webhook_url, {
#             'hub.mode': 'subscribe',
#             'hub.verify_token': 'INVALID_TOKEN',
#             'hub.challenge': 'CHALLENGE_ACCEPTED'
#         })
#         self.assertEqual(response.status_code, 403)
#         self.assertEqual(response.content.decode(), 'Verification failed')

#     def test_get_webhook_verification_missing_parameters(self):
#         response = self.client.get(self.webhook_url, {
#             'hub.mode': 'subscribe',
#             # Missing hub.verify_token and hub.challenge
#         })
#         self.assertEqual(response.status_code, 400)
#         self.assertEqual(response.content.decode(), 'Missing parameters')

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_message_received_with_link(self, MockMessageProcessor):
#         mock_processor_instance = MockMessageProcessor.return_value

#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 "messages": [
#                                     {
#                                         "from": "whatsapp_id",
#                                         "id": "message_id",
#                                         "text": {
#                                             "body": "Check this link: http://testlink.com"
#                                         },
#                                         "type": "text",
#                                         "timestamp": "timestamp"
#                                     }
#                                 ]
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was instantiated and called correctly
#         MockMessageProcessor.assert_called_once()
#         expected_message_data = message_payload['entry'][0]['changes'][0]['value']['messages'][0]
#         expected_from_number = expected_message_data['from']
#         mock_processor_instance.process_whatsapp_message.assert_called_once_with(
#             expected_message_data, expected_from_number
#         )

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_message_received_without_link(self, MockMessageProcessor):
#         mock_processor_instance = MockMessageProcessor.return_value

#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 "messages": [
#                                     {
#                                         "from": "whatsapp_id",
#                                         "id": "message_id",
#                                         "text": {
#                                             "body": "Just a plain message."
#                                         },
#                                         "type": "text",
#                                         "timestamp": "timestamp"
#                                     }
#                                 ]
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was instantiated and called correctly
#         MockMessageProcessor.assert_called_once()
#         expected_message_data = message_payload['entry'][0]['changes'][0]['value']['messages'][0]
#         expected_from_number = expected_message_data['from']
#         mock_processor_instance.process_whatsapp_message.assert_called_once_with(
#             expected_message_data, expected_from_number
#         )

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_non_text_message(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 "messages": [
#                                     {
#                                         "from": "whatsapp_id",
#                                         "id": "message_id",
#                                         "type": "image", # Not a text message
#                                         "image": {
#                                             "id": "image_id"
#                                         },
#                                         "timestamp": "timestamp"
#                                     }
#                                 ]
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     def test_post_handles_invalid_json(self):
#         invalid_json_payload = 'This is not JSON'

#         response = self.client.post(self.webhook_url,
#                                     invalid_json_payload,
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 400)
#         self.assertJSONEqual(response.content.decode(), {'error': 'Invalid JSON'})

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_empty_entry(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [] # Empty entry list
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_entry_without_changes(self, MockMessageProcessor):
#          message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     # Missing changes key
#                 }
#             ]
#         }

#          response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#          self.assertEqual(response.status_code, 200)
#          self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#          # Verify MessageProcessor was NOT called
#          MockMessageProcessor.assert_not_called()

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_change_without_value(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             # Missing value key
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_value_without_messages(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 # Missing messages key
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_messages_empty_list(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 "messages": [] # Empty messages list
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_message_without_type(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 "messages": [
#                                     {
#                                         "from": "whatsapp_id",
#                                         "id": "message_id",
#                                         # Missing type key
#                                         "text": {
#                                             "body": "Check this link: http://testlink.com"
#                                         },
#                                         "timestamp": "timestamp"
#                                     }
#                                 ]
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     @patch('whatsapp_bot.views.MessageProcessor')
#     def test_post_handles_text_message_without_body(self, MockMessageProcessor):
#         message_payload = {
#             "object": "whatsapp_business_account",
#             "entry": [
#                 {
#                     "id": "whatsapp_business_account_id",
#                     "changes": [
#                         {
#                             "value": {
#                                 "messaging_product": "whatsapp",
#                                 "metadata": {
#                                     "display_phone_number": "phone_number",
#                                     "phone_number_id": "phone_number_id"
#                                 },
#                                 "contacts": [
#                                     {
#                                         "profile": {
#                                             "name": "user_name"
#                                         },
#                                         "wa_id": "whatsapp_id"
#                                     }
#                                 ],
#                                 "messages": [
#                                     {
#                                         "from": "whatsapp_id",
#                                         "id": "message_id",
#                                         "type": "text",
#                                         "text": { # Missing body key
#                                         },
#                                         "timestamp": "timestamp"
#                                     }
#                                 ]
#                             },
#                             "field": "messages"
#                         }
#                     ]
#                 }
#             ]
#         }

#         response = self.client.post(self.webhook_url,
#                                     json.dumps(message_payload),
#                                     content_type='application/json')

#         self.assertEqual(response.status_code, 200)
#         self.assertJSONEqual(response.content.decode(), {'status': 'success'})

#         # Verify MessageProcessor was NOT called
#         MockMessageProcessor.assert_not_called()

#     # You might want to add more tests for different message types if the view logic changes
#     # For now, assuming only 'text' type with 'body' is processed. 